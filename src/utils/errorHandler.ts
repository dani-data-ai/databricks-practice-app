/**
 * Centralized error handling utility for the Databricks Practice App
 * Provides consistent error handling patterns across all components
 */

export enum ErrorType {
  NETWORK = 'NETWORK',
  STORAGE = 'STORAGE',
  VALIDATION = 'VALIDATION',
  CACHE = 'CACHE',
  UNKNOWN = 'UNKNOWN'
}

export interface AppError {
  type: ErrorType;
  message: string;
  originalError?: Error;
  timestamp: number;
  context?: string;
}

/**
 * Creates a standardized error object
 */
export function createError(
  type: ErrorType,
  message: string,
  originalError?: Error,
  context?: string
): AppError {
  return {
    type,
    message,
    originalError,
    timestamp: Date.now(),
    context
  };
}

/**
 * Logs error with consistent format
 */
export function logError(error: AppError): void {
  const debugMode = false;

  if (debugMode) {
    console.group(`🚨 ${error.type} Error`);
    console.log('Message:', error.message);
    console.log('Timestamp:', new Date(error.timestamp).toISOString());
    if (error.context) console.log('Context:', error.context);
    if (error.originalError) console.log('Original Error:', error.originalError);
    console.groupEnd();
  } else {
    console.error(`${error.type}: ${error.message}`);
  }
}

/**
 * Gets user-friendly error message
 */
export function getUserFriendlyMessage(error: AppError): string {
  switch (error.type) {
    case ErrorType.NETWORK:
      return 'Network connection issue. Please check your internet connection and try again.';
    case ErrorType.STORAGE:
      return 'Unable to save data locally. Your progress may not be preserved.';
    case ErrorType.VALIDATION:
      return 'Invalid data detected. Please refresh the page and try again.';
    case ErrorType.CACHE:
      return 'Cache error occurred. Clearing cache may help resolve this issue.';
    default:
      return 'An unexpected error occurred. Please try refreshing the page.';
  }
}

/**
 * Storage-safe operations with error handling
 */
export const safeStorage = {
  /**
   * Safely gets item from sessionStorage
   */
  getItem(key: string): string | null {
    try {
      return sessionStorage.getItem(key);
    } catch (error) {
      const appError = createError(
        ErrorType.STORAGE,
        'Failed to read from session storage',
        error as Error,
        `key: ${key}`
      );
      logError(appError);
      return null;
    }
  },

  /**
   * Safely sets item in sessionStorage
   */
  setItem(key: string, value: string): boolean {
    try {
      sessionStorage.setItem(key, value);
      return true;
    } catch (error) {
      const appError = createError(
        ErrorType.STORAGE,
        'Failed to write to session storage',
        error as Error,
        `key: ${key}`
      );
      logError(appError);
      return false;
    }
  },

  /**
   * Safely removes item from sessionStorage
   */
  removeItem(key: string): boolean {
    try {
      sessionStorage.removeItem(key);
      return true;
    } catch (error) {
      const appError = createError(
        ErrorType.STORAGE,
        'Failed to remove from session storage',
        error as Error,
        `key: ${key}`
      );
      logError(appError);
      return false;
    }
  }
};

/**
 * Network request wrapper with error handling
 */
export async function safeNetworkRequest<T>(
  url: string,
  options?: RequestInit,
  context?: string
): Promise<T> {
  try {
    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    const appError = createError(
      ErrorType.NETWORK,
      'Network request failed',
      error as Error,
      context || url
    );
    logError(appError);
    throw appError;
  }
}