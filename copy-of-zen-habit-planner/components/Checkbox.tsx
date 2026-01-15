
import React from 'react';
import { Check } from 'lucide-react';

interface CheckboxProps {
  checked: boolean;
  onToggle: () => void;
  category?: 'religious' | 'fitness' | 'learning' | 'other';
}

const Checkbox: React.FC<CheckboxProps> = ({ checked, onToggle, category }) => {
  const getAccentColor = () => {
    switch (category) {
      case 'religious': return 'bg-indigo-600 border-indigo-600';
      case 'fitness': return 'bg-emerald-600 border-emerald-600';
      case 'learning': return 'bg-amber-500 border-amber-500';
      default: return 'bg-slate-900 border-slate-900';
    }
  };

  return (
    <button
      onClick={onToggle}
      className={`
        w-8 h-8 rounded-full border flex items-center justify-center
        transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-75
        ${checked 
          ? `${getAccentColor()} shadow-[0_5px_15px_-5px_rgba(0,0,0,0.2)] border-transparent scale-100` 
          : 'bg-white border-slate-200 hover:border-slate-400 scale-90 opacity-60 hover:opacity-100'
        }
      `}
      aria-label="Toggle habit status"
    >
      <div className={`transition-all duration-500 ${checked ? 'scale-100 opacity-100' : 'scale-0 opacity-0 rotate-45'}`}>
        <Check className="w-4 h-4 text-white stroke-[3.5px]" />
      </div>
    </button>
  );
};

export default Checkbox;
