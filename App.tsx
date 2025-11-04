
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import StudioPage from './pages/StudioPage';
import HistoryDetailPage from './pages/HistoryDetailPage';
import ImageStudioPage from './pages/ImageStudioPage';
import Header from './components/Header';
import SettingsModal from './components/SettingsModal';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <Router>
      <div className="bg-gray-900 text-white min-h-screen font-sans flex flex-col">
        <Header onSettingsClick={() => setIsSettingsOpen(true)} />
        <main className="container mx-auto max-w-7xl py-8 px-4 sm:px-6 lg:px-8 flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/studio/:trendId" element={<StudioPage />} />
            <Route path="/history/:historyId" element={<HistoryDetailPage />} />
            <Route path="/image-studio" element={<ImageStudioPage />} />
          </Routes>
        </main>
        <SettingsModal 
          isOpen={isSettingsOpen} 
          onClose={() => setIsSettingsOpen(false)} 
        />
        <Footer />
      </div>
    </Router>
  );
};

export default App;
