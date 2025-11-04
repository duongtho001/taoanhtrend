import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getHistoryItem } from '../db';
import { HistoryItem } from '../types';
import { TREND_PRESETS } from '../constants';
import Loader from '../components/Loader';
import { Download, Copy, ArrowLeft, Sparkles, Image as ImageIcon } from 'lucide-react';

const HistoryDetailPage: React.FC = () => {
    const { historyId } = useParams<{ historyId: string }>();
    const navigate = useNavigate();

    const [item, setItem] = useState<HistoryItem | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const trend = useMemo(() => {
        if (!item) return null;
        return TREND_PRESETS.find(t => t.id === item.trendId);
    }, [item]);

    const aspectRatioClass = useMemo(() => {
        if (!item?.aspectRatio) return 'aspect-[3/4]'; // Fallback for old history items
        switch (item.aspectRatio) {
            case '1:1': return 'aspect-square';
            case '9:16': return 'aspect-[9/16]';
            case '1080x1350': return 'aspect-[3/4]';
            default: return 'aspect-[3/4]';
        }
    }, [item]);

    useEffect(() => {
        const fetchItem = async () => {
            if (!historyId) {
                setError("History ID is missing.");
                setLoading(false);
                return;
            }
            try {
                const historyItem = await getHistoryItem(Number(historyId));
                if (historyItem) {
                    setItem(historyItem);
                    setSelectedImage(historyItem.generatedImages[0]);
                } else {
                    setError("Could not find this creation in your history.");
                }
            } catch (err) {
                setError("Failed to load creation from history.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchItem();
    }, [historyId]);
    
    const handleCopyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
    };

    if (loading) {
        return <div className="flex justify-center items-center h-64"><Loader message="Loading from history..." /></div>;
    }

    if (error || !item || !trend) {
        return (
            <div className="text-center">
                <h2 className="text-2xl text-red-500">{error || "Trend details not found!"}</h2>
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
                    <h1 className="text-2xl md:text-3xl font-bold mb-2">Your <span className="text-cyan-400">{trend.name}</span> Creation</h1>
                    <p className="text-gray-400">Created on {new Date(item.createdAt).toLocaleString()}</p>
                </div>
                
                <div>
                    <div className="grid md:grid-cols-2 gap-8 items-start">
                        <div className="flex flex-col items-center">
                            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><ImageIcon className="text-cyan-400"/>Generated Images</h3>
                            {selectedImage && (
                                <div className={`w-full rounded-lg shadow-2xl mb-4 bg-black/20 overflow-hidden ${aspectRatioClass}`}>
                                    <img src={selectedImage} alt="Selected generated trend" className="w-full h-full object-contain" />
                                </div>
                            )}
                            
                            <div className="grid grid-cols-4 gap-2 w-full max-w-md">
                                {item.generatedImages.map((imgSrc, index) => (
                                    <button key={index} onClick={() => setSelectedImage(imgSrc)} className={`rounded-md overflow-hidden aspect-square transition-all duration-200 ${selectedImage === imgSrc ? 'ring-2 ring-cyan-400 scale-105' : 'hover:scale-105 opacity-70 hover:opacity-100'}`}>
                                        <img src={imgSrc} alt={`Result ${index + 1}`} className="w-full h-full object-cover"/>
                                    </button>
                                ))}
                            </div>

                            <div className="flex flex-wrap justify-center gap-4 mt-6">
                                {selectedImage && (
                                    <a href={selectedImage} download={`trendgen_${trend.id}.png`} className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                                        <Download size={20} />
                                        Download Selected
                                    </a>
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
            </div>
        </div>
    );
};

export default HistoryDetailPage;