import { GoogleGenAI, Modality } from "@google/genai";

// Ensure the API key is available from environment variables
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

type AspectRatio = '1:1' | '16:9' | '9:16';
interface UploadedImage {
  data: string; // base64 data URL
  mimeType: string;
}

/**
 * Generates an image based on a text prompt using the Imagen model.
 * @param prompt The text prompt to generate an image from.
 * @param aspectRatio The desired aspect ratio for the image.
 * @returns A data URL string (base64) of the generated image.
 */
export const generateImageFromText = async (prompt: string, aspectRatio: AspectRatio): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: aspectRatio,
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    } else {
      throw new Error("Không có ảnh nào được tạo bởi API.");
    }
  } catch (error) {
    console.error("Lỗi khi tạo ảnh bằng Gemini API (Text-to-Image):", error);
    if (error instanceof Error) {
      throw new Error(error.message);
    }
    throw new Error("Một lỗi không xác định đã xảy ra trong quá trình tạo ảnh.");
  }
};

/**
 * Generates an image based on existing images and a text prompt.
 * @param prompt The text prompt describing the desired changes or new image.
 * @param images An array of uploaded images to use as a base.
 * @returns A data URL string (base64) of the generated image.
 */
export const generateImageFromImages = async (prompt: string, images: UploadedImage[]): Promise<string> => {
  try {
    const imageParts = images.map(img => ({
      inlineData: {
        data: img.data.split(',')[1], // Remove the "data:mime/type;base64," prefix
        mimeType: img.mimeType,
      },
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          ...imageParts,
          { text: prompt },
        ],
      },
      config: {
          responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
      }
    }

    throw new Error("API không trả về ảnh.");
  } catch (error) {
    console.error("Lỗi khi tạo ảnh bằng Gemini API (Image-to-Image):", error);
    if (error instanceof Error) {
      throw new Error(error.message);
    }
    throw new Error("Một lỗi không xác định đã xảy ra trong quá trình tạo ảnh.");
  }
};