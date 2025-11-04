import React from 'react';
import { Link } from 'react-router-dom';
import { TrendPreset } from '../types';
import { Flame, Sparkles } from 'lucide-react';

interface TrendCardProps {
  trend: TrendPreset;
}

const TrendCard: React.FC<TrendCardProps> = ({ trend }) => {
  return (
    <Link 
      to={`/studio/${trend.id}`} 
      className="group relative block bg-gray-800 rounded-lg overflow-hidden shadow-lg transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-cyan-500/20 aspect-[3/4]"
    >
      <img 
        src={trend.previewImageUrl} 
        alt={trend.name} 
        className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-40" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 flex flex-col justify-end">
        <h3 className="text-xl font-bold text-white mb-1">{trend.name}</h3>
        <div className="flex items-center gap-2 text-sm text-pink-400 font-semibold">
          <Flame className="w-4 h-4" />
          <span>Hot Score: {trend.hotScore}</span>
        </div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex items-center gap-2 text-lg font-bold text-white border-2 border-white rounded-full px-6 py-2">
          <Sparkles className="w-5 h-5 text-cyan-300" />
          <span>Create Now</span>
        </div>
      </div>
    </Link>
  );
};

export default TrendCard;
