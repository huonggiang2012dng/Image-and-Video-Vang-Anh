import React from 'react';
import { Spinner } from './Spinner';

interface ImageDisplayProps {
  isLoading: boolean;
  imageUrl: string | null;
  error: string | null;
  prompt: string;
}

const ImageIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const ErrorIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


export const ImageDisplay: React.FC<ImageDisplayProps> = ({ isLoading, imageUrl, error, prompt }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center gap-4 text-gray-400">
          <Spinner />
          <p className="text-lg">Đang tạo kiệt tác của bạn...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center gap-4 text-red-400 bg-red-900/20 p-6 rounded-lg">
          <ErrorIcon className="w-16 h-16" />
          <p className="text-lg font-semibold">Ôi! Đã có lỗi xảy ra.</p>
          <p className="text-center text-sm">{error}</p>
        </div>
      );
    }

    if (imageUrl) {
      return (
        <img
          src={imageUrl}
          alt={prompt || 'Ảnh được tạo bởi AI'}
          className="w-full h-full max-h-[70vh] object-contain rounded-lg shadow-2xl shadow-indigo-900/50"
        />
      );
    }

    return (
      <div className="flex flex-col items-center justify-center gap-4 text-gray-500">
        <ImageIcon className="w-24 h-24" />
        <p className="text-lg">Ảnh của bạn sẽ xuất hiện ở đây</p>
      </div>
    );
  };

  return (
    <div className="w-full bg-gray-800 border-2 border-dashed border-gray-700 rounded-xl flex items-center justify-center p-4 transition-all duration-300 min-h-[40vh]">
      {renderContent()}
    </div>
  );
};