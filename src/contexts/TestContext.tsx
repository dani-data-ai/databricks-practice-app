import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState } from '../types';

interface TestAction {
  type: string;
  payload?: any;
}

const initialState: AppState = {
  currentView: 'menu',
  selectedTest: null,
  selectedDomain: null,
  currentQuestions: [],
  currentQuestion: 0,
  selectedAnswer: null,
  showFeedback: false,
  immediateMode: true,
  answers: [],
  testComplete: false,
  progress: { total: 0, correct: 0, percentage: 0 },
  flaggedQuestions: [],
  showOverview: false,
  isLoadingTest: false,
  loadError: null,
  questionSource: null,
};

function testReducer(state: AppState, action: TestAction): AppState {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };

    case 'SET_LOADING':
      return { ...state, isLoadingTest: action.payload };

    case 'SET_LOAD_ERROR':
      return { ...state, loadError: action.payload };

    case 'START_TEST':
      return {
        ...state,
        selectedTest: action.payload.testId,
        selectedDomain: null,
        currentQuestions: action.payload.questions,
        questionSource: action.payload.source,
        currentView: 'test',
        currentQuestion: 0,
        selectedAnswer: null,
        showFeedback: false,
        answers: [],
        testComplete: false,
        flaggedQuestions: [],
        showOverview: false,
        isLoadingTest: false,
        loadError: null,
      };

    case 'START_STUDY':
      return {
        ...state,
        selectedDomain: action.payload.domainId,
        selectedTest: null,
        currentQuestions: action.payload.questions,
        questionSource: action.payload.source,
        currentView: 'study',
        currentQuestion: 0,
        selectedAnswer: null,
        showFeedback: false,
        answers: [],
        testComplete: false,
        flaggedQuestions: [],
        isLoadingTest: false,
        loadError: null,
      };

    case 'SET_CURRENT_QUESTION':
      return {
        ...state,
        currentQuestion: action.payload,
        selectedAnswer: null,
        showFeedback: false,
      };

    case 'SELECT_ANSWER':
      return {
        ...state,
        selectedAnswer: action.payload.answerIndex,
        showFeedback: state.immediateMode,
        answers: [
          ...state.answers.filter(a => a.questionId !== action.payload.questionId),
          action.payload.answer
        ]
      };

    case 'SET_FEEDBACK':
      return { ...state, showFeedback: action.payload };

    case 'SET_IMMEDIATE_MODE':
      return { ...state, immediateMode: action.payload };

    case 'TOGGLE_QUESTION_FLAG':
      const flaggedQuestions = state.flaggedQuestions.includes(action.payload)
        ? state.flaggedQuestions.filter(id => id !== action.payload)
        : [...state.flaggedQuestions, action.payload];
      return { ...state, flaggedQuestions };

    case 'SET_OVERVIEW':
      return { ...state, showOverview: action.payload };

    case 'COMPLETE_TEST':
      return {
        ...state,
        testComplete: true,
        progress: action.payload
      };

    case 'RESET_TEST':
      return {
        ...initialState,
        immediateMode: state.immediateMode,
      };

    default:
      return state;
  }
}

interface TestContextType {
  state: AppState;
  dispatch: React.Dispatch<TestAction>;
}

const TestContext = createContext<TestContextType | undefined>(undefined);

export function TestProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(testReducer, initialState);

  return (
    <TestContext.Provider value={{ state, dispatch }}>
      {children}
    </TestContext.Provider>
  );
}

export function useTestContext() {
  const context = useContext(TestContext);
  if (context === undefined) {
    throw new Error('useTestContext must be used within a TestProvider');
  }
  return context;
}