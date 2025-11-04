
const GEMINI_API_KEYS_STORAGE_KEY = 'geminiApiKeys';
const WHOMEAI_API_KEY_STORAGE_KEY = 'whomeaiApiKey';

/**
 * Retrieves the image generation API key from local storage.
 * @returns The API key string, or an empty string if not found.
 */
export const getWhomeaiApiKey = (): string => {
  try {
    return localStorage.getItem(WHOMEAI_API_KEY_STORAGE_KEY) || '';
  } catch (error) {
    console.error('Failed to get WhomeAI API key from local storage:', error);
    return '';
  }
};

/**
 * Saves the image generation API key to local storage.
 * @param key - The API key to save.
 */
export const saveWhomeaiApiKey = (key: string): void => {
  try {
    localStorage.setItem(WHOMEAI_API_KEY_STORAGE_KEY, key);
  } catch (error) {
    console.error('Failed to save WhomeAI API key to local storage:', error);
  }
};

/**
 * Retrieves Gemini API keys from local storage.
 * @returns An array of API keys.
 */
export const getGeminiApiKeys = (): string[] => {
  try {
    const keysJson = localStorage.getItem(GEMINI_API_KEYS_STORAGE_KEY);
    if (keysJson) {
      const keys = JSON.parse(keysJson);
      if (Array.isArray(keys)) {
        return keys.filter(k => typeof k === 'string' && k.length > 0);
      }
    }
    return [];
  } catch (error) {
    console.error('Failed to get Gemini API keys from local storage:', error);
    return [];
  }
};

/**
 * Saves an array of Gemini API keys to local storage.
 * @param keys - The array of API keys to save.
 */
export const saveGeminiApiKeys = (keys: string[]): void => {
  try {
    const keysJson = JSON.stringify(keys);
    localStorage.setItem(GEMINI_API_KEYS_STORAGE_KEY, keysJson);
  } catch (error) {
    console.error('Failed to save Gemini API keys to local storage:', error);
  }
};
