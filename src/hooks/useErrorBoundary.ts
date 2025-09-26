import { useState, useCallback } from 'react';
import { ErrorBoundaryState } from '../types';

export function useErrorBoundary() {
  const [errorState, setErrorState] = useState<ErrorBoundaryState>({
    hasError: false,
    errorMessage: ''
  });

  const handleError = useCallback((error: Error, context: string) => {
    try {
      console.error(`Error in ${context}:`, error);
      setErrorState({
        hasError: true,
        errorMessage: `${context}: ${error.message || 'Unknown error'}`
      });
    } catch (handlerError) {
      console.error('Error handler failed:', handlerError);
      setErrorState({
        hasError: true,
        errorMessage: 'Critical error occurred'
      });
    }
  }, []);

  const resetError = useCallback(() => {
    setErrorState({
      hasError: false,
      errorMessage: ''
    });
  }, []);

  return {
    ...errorState,
    handleError,
    resetError
  };
}