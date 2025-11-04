// Fix: Define and export the TrendPreset interface, and remove the circular import.
export interface TrendPreset {
  id: string;
  name: string;
  hotScore: number;
  style: string;
  bgPrompt: string;
  overlays: string[];
  stickers: string[];
  colorLUT: string;
  poseGuide: string;
  captionTemplates: string[];
  hashtags: string[];
  nsfwPolicy: string;
  export: string[];
  previewImageUrl: string;
  regenerationSuggestions: string[];
}

export interface HistoryItem {
  id: number; // Using timestamp for simplicity
  trendId: string;
  originalImage: string; // Stored as a data URL
  generatedImages: string[]; // Array of data URLs
  createdAt: Date;
  aspectRatio: string;
}
