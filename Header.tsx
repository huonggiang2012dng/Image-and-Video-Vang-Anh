import React from 'react';

const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C11.45 2 11 2.45 11 3V4.5C11 5.05 11.45 5.5 12 5.5C12.55 5.5 13 5.05 13 4.5V3C13 2.45 12.55 2 12 2ZM18.5 4.08L17.44 5.14C17.05 5.53 17.05 6.16 17.44 6.55C17.83 6.94 18.46 6.94 18.85 6.55L19.91 5.49C20.3 5.1 20.3 4.47 19.91 4.08C19.52 3.69 18.89 3.69 18.5 4.08ZM21 11H19.5C18.95 11 18.5 11.45 18.5 12C18.5 12.55 18.95 13 19.5 13H21C21.55 13 22 12.55 22 12C22 11.45 21.55 11 21 11ZM18.85 17.44C18.46 17.05 17.83 17.05 17.44 17.44C17.05 17.83 17.05 18.46 17.44 18.85L18.5 19.91C18.89 20.3 19.52 20.3 19.91 19.91C20.3 19.52 20.3 18.89 19.91 18.5L18.85 17.44ZM12 18.5C11.45 18.5 11 18.95 11 19.5V21C11 21.55 11.45 22 12 22C12.55 22 13 21.55 13 21V19.5C13 18.95 12.55 18.5 12 18.5ZM5.15 17.44L4.09 18.5C3.7 18.89 3.7 19.52 4.09 19.91C4.48 20.3 5.11 20.3 5.5 19.91L6.56 18.85C6.95 18.46 6.95 17.83 6.56 17.44C6.17 17.05 5.54 17.05 5.15 17.44ZM3 13H4.5C5.05 13 5.5 12.55 5.5 12C5.5 11.45 5.05 11 4.5 11H3C2.45 11 2 11.45 2 12C2 12.55 2.45 13 3 13ZM5.5 6.55C5.11 6.16 4.48 6.16 4.09 6.55L3.03 5.49C2.64 5.1 2.64 4.47 3.03 4.08C3.42 3.69 4.05 3.69 4.44 4.08L5.5 5.14C5.89 5.53 5.89 6.16 5.5 6.55Z" />
    </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center gap-3">
        <SparklesIcon className="w-8 h-8 text-indigo-400" />
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
          Trình tạo ảnh AI
        </h1>
      </div>
      <p className="mt-4 text-lg text-gray-400">
        Biến lời nói của bạn thành tác phẩm nghệ thuật với sức mạnh của Gemini.
      </p>
    </header>
  );
};