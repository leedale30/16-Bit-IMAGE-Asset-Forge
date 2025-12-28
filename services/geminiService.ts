import { GoogleGenAI } from "@google/genai";
import { PixelAsset } from '../types';

export const generatePixelAsset = async (objectName: string): Promise<PixelAsset> => {
  // Always create a new instance right before the call to ensure the latest API key is used
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

  try {
    const prompt = `Authentic 16-bit style pixel art of a ${objectName}. Design should look like a high-quality sprite asset from a classic 1990s Super Nintendo RPG. Features: sharp edges, distinct color palette, clean dithering, isometric or straight-on view. The object should be centered and clearly recognizable. Isolated on a simple solid dark background. No text, no photo-realism.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: "1K"
        },
      },
    });

    const candidate = response.candidates?.[0];
    if (!candidate?.content?.parts) {
      throw new Error("Invalid response format from Gemini Pro API.");
    }

    // Iterate through parts to find the image data
    for (const part of candidate.content.parts) {
      if (part.inlineData) {
        const base64ImageBytes = part.inlineData.data;
        const imageUrl = `data:${part.inlineData.mimeType || 'image/png'};base64,${base64ImageBytes}`;
        return { name: objectName, url: imageUrl };
      }
    }

    throw new Error("No pixel asset found in the engine output.");
  } catch (error: any) {
    console.error(`Failed to generate Pro image for ${objectName}:`, error);
    if (error.message?.includes("Requested entity was not found")) {
        throw new Error("Requested entity was not found. Please ensure your API key is correct and has access to Gemini 3 Pro.");
    }
    throw new Error(`Could not generate asset for ${objectName}.`);
  }
};