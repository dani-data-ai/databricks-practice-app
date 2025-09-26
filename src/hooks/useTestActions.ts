import { useCallback } from 'react';
import { useTestContext } from '../contexts/TestContext';
import { QuestionService } from '../services/questionService';
import { Answer, TestProgress } from '../types';
import { soundEffects } from '../utils/soundEffects';

export function useTestActions() {
  const { state, dispatch } = useTestContext();

  const setView = useCallback((view: string) => {
    dispatch({ type: 'SET_VIEW', payload: view });
  }, [dispatch]);

  const startPracticeTest = useCallback(async (testId: string) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_LOAD_ERROR', payload: null });

      if (state.selectedTest && state.selectedTest !== testId) {
        QuestionService.clearCache(`test_${state.selectedTest}`);
      }

      const questions = await QuestionService.getTestQuestions(testId);

      if (!questions || questions.length === 0) {
        throw new Error('No questions available for this test');
      }

      dispatch({
        type: 'START_TEST',
        payload: {
          testId,
          questions,
          source: questions[0]?.reference ? 'api' : 'fallback'
        }
      });

      console.log(`✅ Loaded ${questions.length} questions for ${testId}`);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      dispatch({ type: 'SET_LOAD_ERROR', payload: errorMessage });
      console.error('Start Practice Test Error:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [state.selectedTest, dispatch]);

  const startDomainStudy = useCallback(async (domain: string) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_LOAD_ERROR', payload: null });

      if (state.selectedDomain && state.selectedDomain !== domain) {
        QuestionService.clearCache(`domain_${state.selectedDomain}`);
      }

      const questions = await QuestionService.getDomainQuestions(domain);

      if (!questions || questions.length === 0) {
        throw new Error(`No questions available for domain: ${domain}`);
      }

      dispatch({
        type: 'START_STUDY',
        payload: {
          domainId: domain,
          questions,
          source: questions[0]?.reference ? 'api' : 'fallback'
        }
      });

      console.log(`✅ Loaded ${questions.length} questions for domain ${domain}`);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      dispatch({ type: 'SET_LOAD_ERROR', payload: errorMessage });
      console.error('Start Domain Study Error:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [state.selectedDomain, dispatch]);

  const handleAnswerSelect = useCallback((answerIndex: number) => {
    if (state.selectedAnswer !== null || !state.currentQuestions[state.currentQuestion]) return;

    const question = state.currentQuestions[state.currentQuestion];
    if (!question || !question.options || answerIndex >= question.options.length) return;

    const isCorrect = answerIndex === question.correct;
    const newAnswer: Answer = {
      questionId: question.id,
      selected: answerIndex,
      correct: question.correct,
      isCorrect: isCorrect
    };

    // Play sound feedback for immediate mode
    if (state.immediateMode) {
      setTimeout(() => {
        if (isCorrect) {
          soundEffects.playSuccess();
        } else {
          soundEffects.playError();
        }
      }, 100);
    }

    dispatch({
      type: 'SELECT_ANSWER',
      payload: {
        answerIndex,
        questionId: question.id,
        answer: newAnswer
      }
    });
  }, [state.selectedAnswer, state.currentQuestions, state.currentQuestion, dispatch]);

  const nextQuestion = useCallback(() => {
    if (state.currentQuestion >= state.currentQuestions.length - 1) {
      if (state.currentView === 'test') {
        const correct = state.answers.filter(a => a?.isCorrect).length;
        const total = state.currentQuestions.length;
        const percentage = Math.round((correct / total) * 100);

        const progress: TestProgress = {
          total,
          correct,
          percentage
        };

        dispatch({ type: 'COMPLETE_TEST', payload: progress });

        // Play celebration sound for passing score
        if (percentage >= 70) {
          setTimeout(() => soundEffects.playCelebration(), 500);
        }
      } else {
        // In study mode, show completion with score
        const correct = state.answers.filter(a => a?.isCorrect).length;
        const total = state.currentQuestions.length;
        const percentage = Math.round((correct / total) * 100);

        const progress: TestProgress = {
          total,
          correct,
          percentage
        };

        dispatch({ type: 'COMPLETE_TEST', payload: progress });

        // Play celebration sound for passing score in study mode too
        if (percentage >= 70) {
          setTimeout(() => soundEffects.playCelebration(), 500);
        }
      }
      return;
    }

    dispatch({ type: 'SET_CURRENT_QUESTION', payload: state.currentQuestion + 1 });
    soundEffects.playNavigation();
  }, [state.currentQuestion, state.currentQuestions.length, state.currentView, state.answers, dispatch]);

  const previousQuestion = useCallback(() => {
    if (state.currentQuestion > 0) {
      dispatch({ type: 'SET_CURRENT_QUESTION', payload: state.currentQuestion - 1 });
      soundEffects.playNavigation();
    } else if (state.currentView === 'study') {
      // In study mode, loop to last question
      dispatch({ type: 'SET_CURRENT_QUESTION', payload: state.currentQuestions.length - 1 });
      soundEffects.playNavigation();
    }
  }, [state.currentQuestion, state.currentView, state.currentQuestions.length, dispatch]);

  const jumpToQuestion = useCallback((questionIndex: number) => {
    if (questionIndex >= 0 && questionIndex < state.currentQuestions.length) {
      dispatch({ type: 'SET_CURRENT_QUESTION', payload: questionIndex });
      dispatch({ type: 'SET_OVERVIEW', payload: false });
      soundEffects.playClick();
    }
  }, [state.currentQuestions.length, dispatch]);

  const toggleQuestionFlag = useCallback((questionId: string) => {
    dispatch({ type: 'TOGGLE_QUESTION_FLAG', payload: questionId });
  }, [dispatch]);

  const setImmediateMode = useCallback((immediate: boolean) => {
    dispatch({ type: 'SET_IMMEDIATE_MODE', payload: immediate });
  }, [dispatch]);

  const setShowOverview = useCallback((show: boolean) => {
    dispatch({ type: 'SET_OVERVIEW', payload: show });
  }, [dispatch]);

  const exitTest = useCallback(() => {
    try {
      // Clear caches
      if (state.selectedTest) {
        QuestionService.clearCache(`test_${state.selectedTest}`);
      }
      if (state.selectedDomain) {
        QuestionService.clearCache(`domain_${state.selectedDomain}`);
      }

      dispatch({ type: 'RESET_TEST' });
      console.log('✅ Successfully exited test/study mode');
    } catch (error) {
      console.error('Exit Test Error:', error);
      // Force fallback to menu even if error occurs
      dispatch({ type: 'SET_VIEW', payload: 'menu' });
    }
  }, [state.selectedTest, state.selectedDomain, dispatch]);

  const clearAllCache = useCallback(() => {
    QuestionService.clearAll();
  }, []);

  const backToDomainSelection = useCallback(() => {
    try {
      // Clear domain cache if exists
      if (state.selectedDomain) {
        QuestionService.clearCache(`domain_${state.selectedDomain}`);
      }

      dispatch({ type: 'SET_VIEW', payload: 'domains' });
      dispatch({ type: 'SET_CURRENT_QUESTION', payload: 0 });
      dispatch({ type: 'SET_SELECTED_ANSWER', payload: null });
      console.log('✅ Successfully returned to domain selection');
    } catch (error) {
      console.error('Back to Domain Selection Error:', error);
      // Force fallback to domain view even if error occurs
      dispatch({ type: 'SET_VIEW', payload: 'domains' });
    }
  }, [state.selectedDomain, dispatch]);

  return {
    setView,
    startPracticeTest,
    startDomainStudy,
    handleAnswerSelect,
    nextQuestion,
    previousQuestion,
    jumpToQuestion,
    toggleQuestionFlag,
    setImmediateMode,
    setShowOverview,
    exitTest,
    clearAllCache,
    backToDomainSelection,
  };
}