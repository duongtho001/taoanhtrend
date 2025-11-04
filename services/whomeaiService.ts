
import { TrendPreset } from '../types';
import { getWhomeaiApiKey } from '../settings';

const API_BASE_URL = 'https://api.whomeai.com/v1';

interface GenerationResponse {
  data: { b64_json: string }[];
}

const callWhomeaiApi = async (endpoint: string, body: object): Promise<GenerationResponse> => {
  const apiKey = getWhomeaiApiKey();
  if (!apiKey) {
    throw new Error('Vui lòng nhập Key tạo ảnh trong phần Cài đặt.');
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: { message: `API request failed with status ${response.status}` }}));
    if (response.status === 401) {
        throw new Error('Key tạo ảnh không hợp lệ. Vui lòng kiểm tra lại trong Cài đặt.');
    }
    throw new Error(errorData.error?.message || 'Failed to call API.');
  }

  return response.json();
};


export const generateImage = async (prompt: string, size: string = "1024x1024", n: number = 1): Promise<string[]> => {
  const result = await callWhomeaiApi('/images/generations', {
    model: "nano-banana",
    prompt: prompt,
    n: n,
    size: size,
    response_format: "b64_json",
  });

  if (!result.data || result.data.length === 0) {
    throw new Error("API response did not contain image data.");
  }
  return result.data.map(item => `data:image/png;base64,${item.b64_json}`);
};

export const editImage = async (prompt: string, base64Image: string, size: string = "1024x1024", n: number = 1): Promise<string[]> => {
  const result = await callWhomeaiApi('/images/image-edit', {
    model: "nano-banana-r2i",
    prompt: prompt,
    images: [base64Image], 
    n: n,
    size: size,
    response_format: "b64_json",
  });
  
  if (!result.data || result.data.length === 0) {
    throw new Error("API response did not contain image data.");
  }
  return result.data.map(item => `data:image/png;base64,${item.b64_json}`);
};

const constructWhomeaiPrompt = (trend: TrendPreset, customPrompt?: string): string => {
    // A more directive prompt focusing on using only the face and generating the rest.
    // Updated to be more directive about adding frame-like overlays.
    const prompt = `
    IMPORTANT: Use ONLY the face from the provided input image. Generate a completely new photorealistic image of that person.
    The body, clothing, pose, and hairstyle MUST be generated from scratch to fit the scene described below. Do not copy them from the original photo.

    Scene Description:
    - Background: ${trend.bgPrompt}.
    - Overall Style: ${trend.style}.
    - Pose: Create a new pose suitable for the scene, inspired by this guide: ${trend.poseGuide}.
    - Fashion: Design new clothing that matches the scene and style.
    - Frame / Overlays: You MUST add these visual effects to the image: ${trend.overlays.join(', ')}. Some of these effects, like frost or light leaks, should appear as if they are on the camera lens or around the edges of the image, creating a frame-like effect.
    - Color & Mood: The final image should have a color palette and mood described as: ${trend.colorLUT}.

    ${customPrompt ? `User's Custom Request: You must incorporate the following specific change: "${customPrompt}"` : ''}
    
    The final output must be a photorealistic image.
    `.replace(/\s+/g, ' ').trim();

    return prompt;
};

export const generateTrendImages = async (
    base64Image: string,
    trend: TrendPreset,
    aspectRatio: string,
    customPrompt?: string
  ): Promise<string[]> => {
    const prompt = constructWhomeaiPrompt(trend, customPrompt);
    
    const sizeMap: { [key: string]: string } = {
      '1:1': '1024x1024',
      '9:16': '1024x1792',
      '1080x1350': '1024x1280', // This is a 4:5 aspect ratio
    };
    const size = sizeMap[aspectRatio] || '1024x1024';

    // Make a single, efficient API call to generate 4 image variations.
    const results = await editImage(prompt, base64Image, size, 4);

    if (results.length === 0) {
      throw new Error('The AI model failed to return any images. Please try again.');
    }
    
    return results;
};
