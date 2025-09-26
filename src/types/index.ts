export interface Question {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  domain: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  reference?: string;
  testId?: string;
}

export interface RawQuestion {
  id: string | number;
  domain?: string;
  scenario?: string; // For scenario-based questions
  question: string;
  answer?: string; // Legacy field
  correct_answer?: string; // New field from JSON
  distractors?: string[]; // Distractors array
  reference?: string;
}

export interface Answer {
  questionId: string;
  selected: number;
  correct: number;
  isCorrect: boolean;
}

export interface TestProgress {
  total: number;
  correct: number;
  percentage: number;
}

export interface Test {
  id: string;
  name: string;
  description: string;
  icon: string;
  questions?: Question[];
}

export interface Domain {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface TestSession {
  testId?: string;
  domainId?: string;
  currentQuestion: number;
  answers: Answer[];
  flaggedQuestions: string[];
  startTime: Date;
  isComplete: boolean;
}

export type ViewMode = 'menu' | 'domains' | 'practice-tests' | 'test' | 'study';

export interface AppState {
  currentView: ViewMode;
  selectedTest: string | null;
  selectedDomain: string | null;
  currentQuestions: Question[];
  currentQuestion: number;
  selectedAnswer: number | null;
  showFeedback: boolean;
  immediateMode: boolean;
  answers: Answer[];
  testComplete: boolean;
  progress: TestProgress;
  flaggedQuestions: string[];
  showOverview: boolean;
  isLoadingTest: boolean;
  loadError: string | null;
  questionSource: 'api' | 'fallback' | null;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export interface QuestionServiceCache {
  questions: Question[];
  timestamp: number;
}