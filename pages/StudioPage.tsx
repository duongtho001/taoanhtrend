
import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TREND_PRESETS } from '../constants';
import { generateSuggestions } from '../services/geminiService';
import { generateTrendImages } from '../services/whomeaiService';
import { fileToBase64, fileToDataURL } from '../utils/fileUtils';
import { addHistory } from '../db';
import { getGeminiApiKeys } from '../settings';
import Loader from '../components/Loader';
import { UploadCloud, Sparkles, Download, Copy, ArrowLeft, RefreshCw, Layers, AlertTriangle } from 'lucide-react';

type StudioStep = 'upload' | 'generating' | 'result';

const StudioPage: React.FC = () => {
  const { trendId } = useParams<{ trendId: string }>();
  const navigate = useNavigate();
  
  const trend = useMemo(() => TREND_PRESETS.find(t => t.id === trendId), [trendId]);

  const [step, setStep] = useState<StudioStep>('upload');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string>('');
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedAspectRatio, setSelectedAspectRatio] = useState<string>(trend?.export[0] || '1:1');
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [suggestionsLoading, setSuggestionsLoading] = useState(true);
  const [suggestionsError, setSuggestionsError] = useState<string | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');

  const aspectRatioClass = useMemo(() => {
    // This logic is still used for displaying the preview and results correctly.
    // The aspect ratio is now fixed to the trend's default.
    switch (selectedAspectRatio) {
      case '1:1': return 'aspect-square';
      case '9:16': return 'aspect-[9/16]';
      case '1080x1350': return 'aspect-[4/5]';
      default: return 'aspect-[4/5]';
    }
  }, [selectedAspectRatio]);

  useEffect(() => {
    // Reset aspect ratio if trend changes
    if (trend) {
      setSelectedAspectRatio(trend.export[0]);
    }
  }, [trend]);

  useEffect(() => {
    if (trend) {
        setSuggestionsLoading(true);
        setSuggestionsError(null);
        setSuggestions([]);

        const fetchSuggestions = async () => {
            const apiKeys = getGeminiApiKeys();
            if (apiKeys.length === 0) {
              setSuggestionsError("No Gemini API key set. Please add one in settings to get AI-powered ideas.");
              setSuggestions(trend.regenerationSuggestions);
              setSuggestionsLoading(false);
              return;
            }

            try {
                const newSuggestions = await generateSuggestions(trend);
                setSuggestions(newSuggestions);
            } catch (err: any) {
                console.error("Failed to generate suggestions:", err);
                setSuggestionsError(err.message || "Could not generate new ideas. Using defaults.");
                setSuggestions(trend.regenerationSuggestions);
            } finally {
                setSuggestionsLoading(false);
            }
        };
        fetchSuggestions();
    }
  }, [trend]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setUploadedImagePreview(URL.createObjectURL(file));
      setError(null);
    }
  };

  const handleGenerate = async (prompt?: string) => {
    if (!uploadedFile || !trend) return;
    setStep('generating');
    setError(null);
    
    // Clear prompt after using it for generation
    if (prompt) {
        setCustomPrompt('');
    }
    
    // Only clear previous results if it's a completely new generation, not a suggested variation.
    if (!prompt) {
      setGeneratedImages([]);
      setSelectedImage(null);
    }

    try {
      const base64Image = await fileToBase64(uploadedFile);
      const resultDataUrls = await generateTrendImages(base64Image, trend, selectedAspectRatio, prompt);
      
      if (resultDataUrls?.length > 0) {
        setGeneratedImages(resultDataUrls);
        setSelectedImage(resultDataUrls[0]);
        setStep('result');

        // Save to history only on the first generation of a set
        if (!prompt) {
          const originalImageDataUrl = await fileToDataURL(uploadedFile);
          await addHistory({
            id: Date.now(),
            trendId: trend.id,
            originalImage: originalImageDataUrl,
            generatedImages: resultDataUrls,
            createdAt: new Date(),
            aspectRatio: selectedAspectRatio,
          });
        }

      } else {
        throw new Error('AI failed to return any images.');
      }
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred during image generation.');
      setStep('upload');
    }
  };

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };
  
  const handleRestart = () => {
    setStep('upload');
    setUploadedFile(null);
    setUploadedImagePreview('');
    setGeneratedImages([]);
    setSelectedImage(null);
    setError(null);
    setCustomPrompt('');
  };

  if (!trend) {
    return (
      <div className="text-center">
        <h2 className="text-2xl text-red-500">Trend not found!</h2>
        <button onClick={() => navigate('/')} className="mt-4 px-4 py-2 bg-cyan-500 rounded">Go Home</button>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-6xl">
      <button onClick={() => navigate('/')} className="flex items-center gap-2 mb-6 text-gray-400 hover:text-cyan-400 transition-colors">
        <ArrowLeft size={20} />
        Back to Trends
      </button>

      <div className="bg-gray-800 rounded-xl shadow-2xl p-6 md:p-10">
        <div className="text-center border-b border-gray-700 pb-6 mb-6">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Create Your <span className="text-cyan-400">{trend.name}</span> Photo</h1>
          <p className="text-gray-400">Upload your photo to get started.</p>
        </div>

        {step === 'upload' && (
          <div className="flex flex-col items-center">
            <h2 className="text-2xl font-semibold mb-4 text-gray-200">Upload Your Photo</h2>
            <div className="w-full max-w-lg p-8 border-2 border-dashed border-gray-600 rounded-lg text-center cursor-pointer hover:border-cyan-500 hover:bg-gray-700/50 transition-colors">
              <input type="file" id="imageUpload" className="hidden" accept="image/png, image/jpeg, image/webp" onChange={handleFileChange} />
              <label htmlFor="imageUpload" className="cursor-pointer">
                <UploadCloud className="mx-auto h-16 w-16 text-gray-500 mb-4" />
                <p className="text-lg font-medium text-gray-300">Click to upload or drag and drop</p>
                <p className="text-sm text-gray-500">PNG, JPG, or WEBP. Best with a clear subject.</p>
              </label>
            </div>
            {error && (
                <div className="mt-4 p-4 bg-red-900/50 border border-red-500/50 text-red-300 rounded-lg flex items-center gap-3">
                    <AlertTriangle/>
                    <span>{error}</span>
                </div>
            )}
            {uploadedImagePreview && (
              <div className="mt-8 text-center w-full">
                <h3 className="text-xl font-semibold mb-4">Image Preview</h3>
                <div className={`w-full max-w-sm mx-auto rounded-lg shadow-lg bg-black/20 overflow-hidden ${aspectRatioClass}`}>
                  <img src={uploadedImagePreview} alt="Preview" className="w-full h-full object-contain" />
                </div>
                
                <div className="mt-6 w-full max-w-sm mx-auto">
                  <h4 className="text-lg font-semibold text-gray-300 mb-3">Chọn tỉ lệ khung hình</h4>
                  <div className="flex justify-center gap-4 bg-gray-900/50 p-2 rounded-lg">
                    {trend.export.map(ratio => (
                      <button
                        key={ratio}
                        onClick={() => setSelectedAspectRatio(ratio)}
                        className={`flex-1 px-3 py-2 rounded-md font-semibold text-sm transition-colors ${selectedAspectRatio === ratio ? 'bg-cyan-500 text-white shadow-lg' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                      >
                        {ratio === '1080x1350' ? 'Dọc (4:5)' : ratio === '9:16' ? 'Story (9:16)' : 'Vuông (1:1)'}
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={() => handleGenerate()} className="mt-8 flex items-center gap-3 mx-auto bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:scale-105 transition-transform text-lg" disabled={!uploadedFile}>
                  <Sparkles size={22} />
                  Generate My Trend Image
                </button>
              </div>
            )}
          </div>
        )}

        {step === 'generating' && (
          <div className="flex flex-col items-center justify-center min-h-[300px]">
            <Loader message="Our AI is creating your image variations... This may take a moment." />
          </div>
        )}

        {step === 'result' && selectedImage && (
          <div>
            <h2 className="text-3xl font-bold text-center mb-6 text-green-400">Success! Select your favorite:</h2>
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="flex flex-col items-center">
                <div className={`w-full rounded-lg shadow-2xl mb-4 bg-black/20 overflow-hidden ${aspectRatioClass}`}>
                    <img src={selectedImage} alt="Selected generated trend" className="w-full h-full object-contain" />
                </div>
                
                <div className="grid grid-cols-4 gap-2 w-full max-w-md">
                    {generatedImages.map((imgSrc, index) => (
                        <button key={index} onClick={() => setSelectedImage(imgSrc)} className={`rounded-md overflow-hidden aspect-square transition-all duration-200 ${selectedImage === imgSrc ? 'ring-2 ring-cyan-400 scale-105' : 'hover:scale-105 opacity-70 hover:opacity-100'}`}>
                            <img src={imgSrc} alt={`Result ${index + 1}`} className="w-full h-full object-cover"/>
                        </button>
                    ))}
                </div>

                <div className="flex flex-wrap justify-center gap-4 mt-6">
                  <a href={selectedImage} download={`trendgen_${trend.id}.png`} className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    <Download size={20} />
                    Download
                  </a>
                   <button onClick={() => handleGenerate(customPrompt)} className="flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    <RefreshCw size={20} />
                    {customPrompt ? 'Regenerate with change' : 'Regenerate'}
                  </button>
                  <button onClick={handleRestart} className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    <Layers size={20} />
                    Create Another
                  </button>
                </div>
                 <div className="mt-8 w-full max-w-md">
                    <h4 className="text-lg font-semibold text-center text-gray-300 mb-4">
                        Tùy chỉnh hoặc chọn gợi ý tạo lại:
                    </h4>
                    <textarea
                        value={customPrompt}
                        onChange={(e) => setCustomPrompt(e.target.value)}
                        placeholder="Thêm yêu cầu của bạn ở đây (ví dụ: thêm một chiếc kính râm, đổi tóc thành màu đỏ...)"
                        className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 mb-4"
                        rows={3}
                    />
                  {suggestionsLoading && (
                    <div className="flex justify-center items-center h-24">
                      <div className="w-6 h-6 border-2 border-t-cyan-400 border-gray-600 rounded-full animate-spin"></div>
                      <p className="ml-3 text-gray-400">Đang lấy ý tưởng mới...</p>
                    </div>
                  )}
                  {suggestionsError && !suggestionsLoading && (
                    <p className="text-center text-sm text-yellow-400">{suggestionsError}</p>

                  )}
                  {!suggestionsLoading && suggestions.length > 0 && (
                    <div className="flex flex-wrap justify-center gap-3">
                      {suggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => setCustomPrompt(suggestion)}
                          className="px-4 py-2 bg-gray-700 text-gray-200 rounded-full text-sm hover:bg-cyan-600 hover:text-white transition-colors"
                          aria-label={`Use suggestion: ${suggestion}`}
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="bg-gray-900 p-6 rounded-lg mt-8 md:mt-0">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><Sparkles className="text-pink-400" size={22}/> Caption & Hashtag Ideas</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-gray-400 mb-2">Captions:</h4>
                    <ul className="space-y-2">
                      {trend.captionTemplates.map((caption, index) => (
                        <li key={index} className="flex items-center justify-between gap-2 text-sm bg-gray-800 p-2 rounded">
                          <span className="text-gray-300">{caption}</span>
                          <button onClick={() => handleCopyToClipboard(caption)} title="Copy caption" className="text-gray-500 hover:text-cyan-400"><Copy size={16}/></button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-400 mb-2">Hashtags:</h4>
                    <div className="flex items-center justify-between gap-2 bg-gray-800 p-2 rounded">
                        <p className="text-sm text-gray-300 break-all">{trend.hashtags.join(' ')}</p>
                        <button onClick={() => handleCopyToClipboard(trend.hashtags.join(' '))} title="Copy hashtags" className="text-gray-500 hover:text-cyan-400 flex-shrink-0"><Copy size={16}/></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudioPage;
