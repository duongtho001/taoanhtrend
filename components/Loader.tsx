
import React from 'react';

interface LoaderProps {
  message?: string;
}

const Loader: React.FC<LoaderProps> = ({ message = "Processing..." }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-8 bg-gray-800/50 rounded-lg">
      <div className="w-12 h-12 border-4 border-t-[#00E0FF] border-gray-600 rounded-full animate-spin"></div>
      <p className="text-lg text-gray-300 font-medium">{message}</p>
    </div>
  );
};

export default Loader;
