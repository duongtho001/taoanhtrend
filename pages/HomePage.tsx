import React from 'react';
import TrendCard from '../components/TrendCard';
import { TREND_PRESETS } from '../constants';
import HistorySection from '../components/HistorySection';

const HomePage: React.FC = () => {
  const sortedTrends = [...TREND_PRESETS].sort((a, b) => b.hotScore - a.hotScore);

  return (
    <div className="container mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Today's Hottest Trends
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
          APP CỦA ĐƯỜNG THỌ Liên hệ zalo 0934415387 để nhận key test
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {sortedTrends.map(trend => (
          <TrendCard key={trend.id} trend={trend} />
        ))}
      </div>
      
      <HistorySection />
    </div>
  );
};

export default HomePage;