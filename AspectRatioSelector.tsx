import React from 'react';

type AspectRatio = '1:1' | '16:9' | '9:16';

interface AspectRatioSelectorProps {
  selectedRatio: AspectRatio;
  onRatioChange: (ratio: AspectRatio) => void;
  disabled: boolean;
}

// FIX: Changed JSX.Element to React.ReactNode to resolve "Cannot find namespace 'JSX'" error.
const ratios: { value: AspectRatio; label: string; icon: React.ReactNode }[] = [
  { 
    value: '1:1', 
    label: 'Vuông', 
    icon: <div className="w-7 h-7 border-2 border-current rounded-md"></div> 
  },
  { 
    value: '16:9', 
    label: 'Ngang', 
    icon: <div className="w-10 h-6 border-2 border-current rounded-md"></div> 
  },
  { 
    value: '9:16', 
    label: 'Dọc', 
    icon: <div className="w-6 h-10 border-2 border-current rounded-md"></div> 
  },
];

export const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ selectedRatio, onRatioChange, disabled }) => {
  return (
    <div className="flex flex-col items-center gap-3">
      <label id="aspect-ratio-label" className="text-md font-medium text-gray-300">Tỷ lệ khung hình</label>
      <div className="flex justify-center items-stretch gap-4 p-2 bg-gray-800 rounded-xl" role="radiogroup" aria-labelledby="aspect-ratio-label">
        {ratios.map(({ value, label, icon }) => (
          <button
            key={value}
            onClick={() => onRatioChange(value)}
            disabled={disabled}
            className={`flex flex-col items-center justify-between gap-2 px-4 py-3 rounded-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 focus-visible:ring-indigo-500 ${
              selectedRatio === value
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-gray-700/50 text-gray-400 hover:bg-gray-700 hover:text-white'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
            aria-label={`${label} (${value})`}
            aria-checked={selectedRatio === value}
            role="radio"
          >
            {icon}
            <span className="text-sm font-semibold">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};