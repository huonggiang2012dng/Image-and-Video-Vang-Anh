import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { ImageDisplay } from './components/ImageDisplay';
import { generateImageFromText, generateImageFromImages } from './services/geminiService';
import { AspectRatioSelector } from './components/AspectRatioSelector';
import { ImageUploader, UploadedImage } from './components/ImageUploader';


type AspectRatio = '1:1' | '16:9' | '9:16';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);

  const handleGenerateClick = useCallback(async () => {
    if (!prompt || isLoading) return;

    setIsLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      let generatedImageUrl: string;
      if (uploadedImages.length > 0) {
        generatedImageUrl = await generateImageFromImages(prompt, uploadedImages);
      } else {
        generatedImageUrl = await generateImageFromText(prompt, aspectRatio);
      }
      setImageUrl(generatedImageUrl);
    } catch (err) {
      if (err instanceof Error) {
        setError(`Không thể tạo ảnh: ${err.message}`);
      } else {
        setError('Đã xảy ra một lỗi không xác định.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [prompt, isLoading, aspectRatio, uploadedImages]);

  const hasUploadedImages = uploadedImages.length > 0;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl flex flex-col">
        <Header />
        <main className="flex-grow flex flex-col gap-8 mt-8">
          <ImageUploader onImagesChange={setUploadedImages} disabled={isLoading} />
          <PromptInput
            prompt={prompt}
            setPrompt={setPrompt}
            onSubmit={handleGenerateClick}
            isLoading={isLoading}
            placeholder={hasUploadedImages 
              ? "Mô tả những gì bạn muốn thay đổi hoặc tạo ra từ ảnh..." 
              : "Ví dụ: Một con sư tử oai vệ đội vương miện, ánh sáng điện ảnh..."}
            buttonText={hasUploadedImages ? "Chỉnh sửa & Tạo" : "Tạo ảnh"}
          />
          {!hasUploadedImages && (
            <AspectRatioSelector
              selectedRatio={aspectRatio}
              onRatioChange={setAspectRatio}
              disabled={isLoading}
            />
          )}
          <ImageDisplay
            isLoading={isLoading}
            imageUrl={imageUrl}
            error={error}
            prompt={prompt}
          />
        </main>
      </div>
    </div>
  );
};

export default App;