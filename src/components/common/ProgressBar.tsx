import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
  className?: string;
}

export function ProgressBar({ current, total, className = '' }: ProgressBarProps) {
  const progressPercent = ((current + 1) / total) * 100;

  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="font-bold">
          Question {current + 1} of {total}
        </span>
      </div>
      <div className="w-full bg-gray-300 rounded-full h-4 border-2 border-black">
        <div
          className="bg-green-400 h-full rounded-full transition-all duration-500 animate-progress"
          style={{
            width: `${progressPercent}%`,
            '--progress-width': `${progressPercent}%`
          } as React.CSSProperties}
        />
      </div>
    </div>
  );
}