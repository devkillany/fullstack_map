
import React from 'react';

interface ProgressBarProps {
  progress: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ 
  progress, 
  label, 
  size = 'md',
  color = 'bg-blue-500' 
}) => {
  const height = size === 'sm' ? 'h-1.5' : size === 'md' ? 'h-3' : 'h-6';
  
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between mb-2">
          <span className="text-sm font-medium text-slate-300">{label}</span>
          <span className="text-sm font-semibold text-slate-100">{Math.round(progress)}%</span>
        </div>
      )}
      <div className={`w-full bg-slate-800 rounded-full ${height} overflow-hidden shadow-inner`}>
        <div 
          className={`${color} h-full transition-all duration-700 ease-out rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
