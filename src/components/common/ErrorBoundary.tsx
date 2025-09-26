import { AlertCircle } from 'lucide-react';

interface ErrorBoundaryProps {
  hasError: boolean;
  errorMessage: string;
  onReset: () => void;
}

export function ErrorBoundary({ hasError, errorMessage, onReset }: ErrorBoundaryProps) {
  if (!hasError) return null;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-pink-400">
      <div className="bg-white p-6 rounded-lg border-4 border-black text-center max-w-md w-full">
        <AlertCircle className="mx-auto mb-4 text-red-500" size={48} />
        <h2 className="text-xl font-bold mb-4 text-red-600">Something Went Wrong</h2>
        <p className="text-gray-600 mb-4 text-sm">{errorMessage || 'An unexpected error occurred'}</p>
        <div className="flex flex-col gap-2">
          <button
            onClick={onReset}
            className="btn-primary"
          >
            🔄 Try Again
          </button>
          <button
            onClick={() => window.location.reload()}
            className="btn-secondary"
          >
            ↻ Reload Page
          </button>
        </div>
      </div>
    </div>
  );
}