import React, { useState, useEffect } from 'react';
import { HistoryItem } from '../types';
import { getHistory } from '../db';
import { TREND_PRESETS } from '../constants';
import { Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const HistorySection: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const items = await getHistory();
        setHistory(items);
      } catch (error) {
        console.error("Failed to load history:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) {
    return null; // Or a loading skeleton
  }
  
  if (history.length === 0) {
    return null; // Don't show the section if there's no history
  }

  const getTrendName = (trendId: string) => {
    return TREND_PRESETS.find(t => t.id === trendId)?.name || 'Unknown Trend';
  }

  return (
    <div className="mt-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Your Creation History
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Your recent creations are saved right here in your browser.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
        {history.map(item => (
          <Link 
            to={`/history/${item.id}`} 
            key={item.id} 
            className="group relative block bg-gray-800 rounded-lg overflow-hidden shadow-lg transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-cyan-500/20 aspect-[3/4]"
          >
             <img 
                src={item.generatedImages[0]} // Show the first generated image as thumbnail
                alt={`Generated on ${item.createdAt.toLocaleString()}`}
                className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-50"
              />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 flex flex-col justify-end">
                <h3 className="text-lg font-bold text-white">{getTrendName(item.trendId)}</h3>
                <p className="text-xs text-gray-300 flex items-center gap-1.5 mt-1">
                    <Clock size={12}/>
                    {new Date(item.createdAt).toLocaleString()}
                </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HistorySection;
