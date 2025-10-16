import React, { useCallback, useState } from 'react';

export interface UploadedImage {
  data: string; // base64 data URL
  mimeType: string;
}

interface ImageUploaderProps {
  onImagesChange: (images: UploadedImage[]) => void;
  disabled: boolean;
}

const fileToBase64 = (file: File): Promise<UploadedImage> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve({
      data: reader.result as string,
      mimeType: file.type,
    });
    reader.onerror = (error) => reject(error);
  });
};

const UploadIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
);

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImagesChange, disabled }) => {
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);

  const handleFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const files = Array.from(event.target.files);
      const imagePromises = files.map(fileToBase64);
      try {
        const newImages = await Promise.all(imagePromises);
        const updatedImages = [...uploadedImages, ...newImages];
        setUploadedImages(updatedImages);
        onImagesChange(updatedImages);
      } catch (error) {
        console.error("Lỗi khi đọc file:", error);
      }
    }
  }, [uploadedImages, onImagesChange]);
  
  const removeImage = (index: number) => {
    const updatedImages = uploadedImages.filter((_, i) => i !== index);
    setUploadedImages(updatedImages);
    onImagesChange(updatedImages);
  };

  return (
    <div className="w-full flex flex-col gap-4">
        <label htmlFor="image-upload" className={`relative flex flex-col items-center justify-center w-full h-32 px-4 transition bg-gray-800 border-2 border-gray-700 border-dashed rounded-md appearance-none ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:border-indigo-400'}`}>
            <div className="flex items-center space-x-2">
                <UploadIcon className="w-8 h-8 text-gray-500" />
                <span className="font-medium text-gray-400">
                    Nhấn để tải ảnh lên
                    <span className="text-indigo-400"> hoặc kéo và thả</span>
                </span>
            </div>
            <input 
              id="image-upload"
              type="file" 
              multiple 
              accept="image/*" 
              onChange={handleFileChange} 
              disabled={disabled}
              className="absolute top-0 left-0 w-full h-full opacity-0"
            />
        </label>
        {uploadedImages.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
                {uploadedImages.map((image, index) => (
                    <div key={index} className="relative aspect-square group">
                        <img src={image.data} alt={`Uploaded preview ${index + 1}`} className="w-full h-full object-cover rounded-md" />
                        <button 
                            onClick={() => removeImage(index)}
                            className="absolute top-1 right-1 w-6 h-6 bg-black/60 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            aria-label={`Xóa ảnh ${index + 1}`}
                            disabled={disabled}
                        >
                            &times;
                        </button>
                    </div>
                ))}
            </div>
        )}
    </div>
  );
};