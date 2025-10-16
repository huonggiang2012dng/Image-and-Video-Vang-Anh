import React from 'react';

interface PromptInputProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  placeholder: string;
  buttonText: string;
}

const MagicWandIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.68 8.23l-3.39-3.39a1.5 1.5 0 00-2.12 0l-3.38 3.38a.5.5 0 01-.71 0l-.71-.71a.5.5 0 010-.71l3.38-3.38a1.5 1.5 0 000-2.12l-1.41-1.41a1.5 1.5 0 00-2.12 0L8.43 3.73a.5.5 0 01-.71 0l-.71-.71a.5.5 0 010-.71l3.76-3.76a1.5 1.5 0 00-2.12-2.12L1.32 8.05a4.5 4.5 0 000 6.36l8.49 8.49a4.5 4.5 0 006.36 0l6.51-6.51a1.5 1.5 0 000-2.12l-3.39-3.39a.5.5 0 010-.71l.71-.71a.5.5 0 01.71 0l3.39 3.39a1.5 1.5 0 002.12 0l1.41-1.41a1.5 1.5 0 000-2.12zm-8.84 9.19l-7.07-7.07a.5.5 0 010-.71l1.41-1.41a.5.5 0 01.71 0l7.07 7.07a.5.5 0 010 .71l-1.41 1.41a.5.5 0 01-.71 0z" />
    </svg>
);


export const PromptInput: React.FC<PromptInputProps> = ({ prompt, setPrompt, onSubmit, isLoading, placeholder, buttonText }) => {
  return (
    <div className="relative w-full">
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder={placeholder}
        className="w-full h-28 p-4 pr-48 bg-gray-800 border-2 border-gray-700 rounded-lg text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none"
        disabled={isLoading}
      />
      <button
        onClick={onSubmit}
        disabled={isLoading || !prompt.trim()}
        className="absolute top-1/2 right-4 -translate-y-1/2 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 disabled:transform-none"
      >
        <MagicWandIcon className="w-5 h-5" />
        {isLoading ? 'Đang tạo...' : buttonText}
      </button>
    </div>
  );
};