
import { GoogleGenAI, Type } from "@google/genai";
import { TrendPreset } from '../types';
import { getGeminiApiKeys } from '../settings';

export const generateSuggestions = async (trend: TrendPreset): Promise<string[]> => {
  const apiKeys = getGeminiApiKeys();
  if (apiKeys.length === 0) {
    throw new Error('No Gemini API key set. Please add a key in the settings.');
  }
  const apiKey = apiKeys[0]; 
  const ai = new GoogleGenAI({ apiKey });

  const prompt = `You are a creative assistant for a photo generation app. The user has selected the trend "${trend.name}". 
  The theme is: "${trend.bgPrompt}" with a style of "${trend.style}". 
  Generate exactly 10 unique and creative suggestions for the user to regenerate their image with slight modifications.
  The suggestions should be short, actionable phrases in Vietnamese. 
  Each suggestion should be a complete idea, like "Thử trang phục khác: một bộ áo giáp", "Bối cảnh khác: trên lưng ngựa", or "Tư thế khác: đang múa kiếm".
  Return the suggestions as a JSON array of 10 strings. Only output the JSON array.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });
    
    const jsonString = response.text.trim();
    const suggestions = JSON.parse(jsonString);

    if (Array.isArray(suggestions) && suggestions.every(s => typeof s === 'string')) {
      return suggestions.slice(0, 10);
    } else {
      throw new Error("Parsed JSON is not an array of strings.");
    }

  } catch (error) {
    console.error("Error generating suggestions:", error);
    throw new Error("Failed to generate creative ideas from the AI. Please check your API key or try again.");
  }
};
