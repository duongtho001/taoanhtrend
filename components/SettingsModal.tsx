
import React, { useState, useEffect } from 'react';
import { getGeminiApiKeys, saveGeminiApiKeys, getWhomeaiApiKey, saveWhomeaiApiKey } from '../settings';
import { X, Save, Trash2, KeyRound } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [geminiKeysText, setGeminiKeysText] = useState('');
  const [whomeaiKey, setWhomeaiKey] = useState('');

  useEffect(() => {
    if (isOpen) {
      const geminiKeys = getGeminiApiKeys();
      setGeminiKeysText(geminiKeys.join('\n'));

      const currentWhomeaiKey = getWhomeaiApiKey();
      setWhomeaiKey(currentWhomeaiKey);
    }
  }, [isOpen]);

  const handleSave = () => {
    const geminiKeys = geminiKeysText
      .split('\n')
      .map(k => k.trim())
      .filter(k => k.length > 0);
    saveGeminiApiKeys(geminiKeys);
    saveWhomeaiApiKey(whomeaiKey.trim());
    onClose();
  };
  
  const handleClear = () => {
      saveGeminiApiKeys([]);
      setGeminiKeysText('');
      saveWhomeaiApiKey('');
      setWhomeaiKey('');
  }

  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 rounded-lg shadow-2xl p-6 w-full max-w-md border border-gray-700 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-3 right-3 p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-colors"
          aria-label="Close settings"
        >
          <X className="h-6 w-6" />
        </button>

        <h2 className="text-2xl font-bold mb-4 text-white">API Key Settings</h2>
        
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-pink-400 mb-3 flex items-center gap-2">
                    <KeyRound size={20} />
                    Key Liên hệ Thọ mới tạo được
                </h3>
                <label htmlFor="whomeaiApiKey" className="block text-sm font-medium text-gray-300 sr-only">
                    Image Generation Key
                </label>
                <input
                    type="password"
                    id="whomeaiApiKey"
                    value={whomeaiKey}
                    onChange={(e) => setWhomeaiKey(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 font-mono text-sm"
                    placeholder="Nhập key tạo ảnh của bạn vào đây..."
                />
            </div>
            <hr className="border-gray-700" />
            <div>
                <h3 className="text-lg font-semibold text-cyan-400 mb-2">Trend Suggestion (Gemini)</h3>
                <p className="text-gray-400 mb-4 text-sm">
                (Tùy chọn) Nhập Google Gemini API key của bạn để sử dụng tính năng gợi ý ý tưởng.
                </p>
                <label htmlFor="geminiApiKeys" className="block text-sm font-medium text-gray-300 sr-only">
                    Gemini API Keys
                </label>
                <textarea
                    id="geminiApiKeys"
                    value={geminiKeysText}
                    onChange={(e) => setGeminiKeysText(e.target.value)}
                    className="w-full h-32 bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-mono text-sm"
                    placeholder="...gemini_key_1...
...gemini_key_2..."
                />
            </div>
        </div>

        <div className="flex justify-between items-center mt-8 gap-4">
          <button
            onClick={handleClear}
            className="flex items-center gap-2 px-4 py-2 bg-red-800/50 text-red-300 rounded-md hover:bg-red-800 transition-colors"
          >
            <Trash2 size={16} />
            Clear All Keys
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-2 bg-cyan-600 text-white font-semibold rounded-md hover:bg-cyan-700 transition-colors"
          >
            <Save size={16} />
            Save Keys
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
