import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  title?: string;
  subtitle?: string;
}

export const LoadingSpinner = React.memo(function LoadingSpinner({
  title = "Loading Questions...",
  subtitle = "Loading your practice questions"
}: LoadingSpinnerProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-400">
      <div className="bg-white p-8 rounded-lg border-4 border-black text-center">
        <Loader2 className="animate-spin mx-auto mb-4" size={48} />
        <h2 className="text-xl font-bold mb-2">{title}</h2>
        <p className="text-gray-600">{subtitle}</p>
      </div>
    </div>
  );
});