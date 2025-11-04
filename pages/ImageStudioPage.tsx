
import React, { useState, useMemo } from 'react';
import { generateImage, editImage } from '../services/whomeaiService';
import Loader from '../components/Loader';
import { Wand2, Edit, RefreshCw, AlertTriangle, Download } from 'lucide-react';

const sizeOptions = [
  { label: 'Square', value: '1024x1024', className: 'aspect-square' },
  { label: 'Portrait', value: '1024x1792', className: 'aspect-[9/16]' },
  { label: 'Landscape', value: '1792x1024', className: 'aspect-[16/9]' },
];

const ImageStudioPage: React.FC = () => {
  const [prompt, setPrompt] = useState('A cat astronaut on the moon, cinematic lighting');
  const [editPrompt, setEditPrompt] = useState('Make it a dog instead of a cat');
  const [currentImageUrl, setCurrentImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedSize, setSelectedSize] = useState('1024x1024');

  const aspectRatioClass = useMemo(() => {
    return sizeOptions.find(opt => opt.value === selectedSize)?.className || 'aspect-square';
  }, [selectedSize]);

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsLoading(true);
    setError('');
    setCurrentImageUrl('');
    try {
      const resultUrls = await generateImage(prompt, selectedSize, 1);
      if (resultUrls.length > 0) {
        setCurrentImageUrl(resultUrls[0]);
      } else {
        throw new Error("AI failed to generate an image.");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = async () => {
    if (!editPrompt || !currentImageUrl) return;
    setIsLoading(true);
    setError('');
    try {
      const base64Data = currentImageUrl.split(',')[1];
      const resultUrls = await editImage(editPrompt, base64Data, selectedSize, 1);
      if (resultUrls.length > 0) {
        setCurrentImageUrl(resultUrls[0]);
      } else {
        throw new Error("AI failed to return an edited image.");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartOver = () => {
    setCurrentImageUrl('');
    setError('');
    setPrompt('A cat astronaut on the moon, cinematic lighting');
    setEditPrompt('Make it a dog instead of a cat');
    setSelectedSize('1024x1024');
  };

  return (
    <div className="container mx-auto max-w-6xl">
       <div className="text-center border-b border-gray-700 pb-6 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Image Studio</h1>
          <p className="text-gray-400">Generate and edit images with AI.</p>
        </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Controls Column */}
        <div className="bg-gray-800 rounded-xl shadow-2xl p-6 space-y-6">
          {!currentImageUrl ? (
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-200 flex items-center gap-3"><Wand2 className="text-pink-400" /> Generate Image</h2>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Aspect Ratio</label>
                <div className="flex justify-center gap-4 bg-gray-900/50 p-2 rounded-lg">
                  {sizeOptions.map(opt => (
                    <button 
                      key={opt.value} 
                      onClick={() => setSelectedSize(opt.value)} 
                      className={`flex-1 px-3 py-2 rounded-md font-semibold text-sm transition-colors ${selectedSize === opt.value ? 'bg-pink-500 text-white shadow-lg' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              
              <label htmlFor="generate-prompt" className="block text-sm font-medium text-gray-300 mb-2">Prompt</label>
              <textarea
                id="generate-prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={4}
                className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
                placeholder="e.g., A photo of a Shiba Inu dog with a backpack riding a bike."
              />
              <button
                onClick={handleGenerate}
                disabled={isLoading || !prompt}
                className="mt-4 w-full flex items-center justify-center gap-3 bg-gradient-to-r from-pink-500 to-orange-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:scale-105 transition-transform text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Wand2 size={22} />
                Generate
              </button>
            </div>
          ) : (
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-200 flex items-center gap-3"><Edit className="text-cyan-400"/> Edit Image</h2>
              <label htmlFor="edit-prompt" className="block text-sm font-medium text-gray-300 mb-2">Edit Instruction</label>
              <textarea
                id="edit-prompt"
                value={editPrompt}
                onChange={(e) => setEditPrompt(e.target.value)}
                rows={4}
                className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                placeholder="e.g., Add a red scarf to the dog."
              />
              <div className="mt-4 space-y-3">
                <button
                  onClick={handleEdit}
                  disabled={isLoading || !editPrompt}
                  className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:scale-105 transition-transform text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Edit size={22} />
                  Apply Edit
                </button>
                <button
                  onClick={handleStartOver}
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-3 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg transition-colors disabled:opacity-50"
                >
                  <RefreshCw size={20} />
                  Start Over
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Image Column */}
        <div className={`bg-gray-800 rounded-xl shadow-2xl p-4 flex items-center justify-center w-full ${aspectRatioClass}`}>
          {isLoading ? (
            <Loader message={currentImageUrl ? "Editing your masterpiece..." : "Conjuring your image..."} />
          ) : error ? (
            <div className="text-center text-red-400 flex flex-col items-center gap-3">
              <AlertTriangle size={48} />
              <p className="font-semibold">An Error Occurred</p>
              <p className="text-sm">{error}</p>
            </div>
          ) : currentImageUrl ? (
            <div className="relative group w-full h-full">
              <img src={currentImageUrl} alt="Generated content" className="w-full h-full object-contain rounded-lg"/>
              <a
                href={currentImageUrl}
                download="generated-image.png"
                className="absolute bottom-4 right-4 flex items-center gap-2 bg-black/50 text-white font-bold py-2 px-4 rounded-lg backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Download size={20} />
                Download
              </a>
            </div>
          ) : (
            <div className="text-center text-gray-500">
              <Wand2 size={64} className="mx-auto mb-4" />
              <p className="text-lg">Your generated image will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageStudioPage;