
import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Settings, Wand2 } from 'lucide-react';

interface HeaderProps {
  onSettingsClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSettingsClick }) => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-700">
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold">
              <div className="p-2 bg-gradient-to-tr from-[#00E0FF] to-[#FF477E] rounded-lg">
                <Camera className="h-6 w-6 text-white" />
              </div>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-400">
                TrendGen AI
              </span>
            </Link>
            <Link 
              to="/image-studio" 
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
              title="Image Studio"
            >
                <Wand2 className="h-5 w-5" />
                <span className="hidden sm:inline">Image Studio</span>
            </Link>
          </div>
          <button 
            onClick={onSettingsClick} 
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-colors"
            aria-label="Settings"
          >
            <Settings className="h-6 w-6" />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
