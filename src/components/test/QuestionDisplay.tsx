import React from 'react';
import { Grid, Flag, ArrowLeft, ChevronRight, X, BookOpen } from 'lucide-react';
import { CheckCircle, XCircle } from 'lucide-react';
import { BadgeWatermark } from '../common/BadgeWatermark';
import { ProgressBar } from '../common/ProgressBar';
import { useTestContext } from '../../contexts/TestContext';
import { useTestActions } from '../../hooks/useTestActions';

export const QuestionDisplay = React.memo(function QuestionDisplay() {
  const { state } = useTestContext();
  const {
    handleAnswerSelect,
    nextQuestion,
    previousQuestion,
    toggleQuestionFlag,
    setImmediateMode,
    setShowOverview,
    exitTest,
    backToDomainSelection
  } = useTestActions();

  if (state.currentQuestions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-pink-400">
        <div className="bg-white p-6 rounded-lg border-4 border-black text-center max-w-sm w-full">
          <h2 className="text-xl font-bold mb-4">No Questions Available</h2>
          <p className="text-gray-600 mb-4">Please try refreshing or contact support if this persists.</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary w-full"
          >
            Refresh Page
          </button>
        </div>
      </div>
    );
  }

  const question = state.currentQuestions[state.currentQuestion];

  if (!question) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-pink-400">
        <div className="bg-white p-6 rounded-lg border-4 border-black text-center max-w-sm w-full">
          <h2 className="text-xl font-bold mb-4">Question Not Found</h2>
          <p className="text-gray-600 mb-4">This question could not be loaded. Please try refreshing.</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary w-full"
          >
            Refresh Page
          </button>
        </div>
      </div>
    );
  }
  const isStudyMode = state.currentView === 'study';

  return (
    <div className="min-h-screen relative bg-pink-400 animate-fade-in">
      <BadgeWatermark opacity={0.08} size={120} count={8} />

      <div className="container mx-auto p-4 relative z-10 animate-slide-up"
           style={{ animationDelay: '0.1s' }}>
        <div className="max-w-4xl mx-auto">
          <div className="bg-yellow-100 rounded-lg p-6 border-4 border-black">
            {/* Header */}
            <div className="mb-4 flex justify-between items-center">
              <h3 className="text-lg font-bold">
                {isStudyMode ? `Study Mode: ${state.selectedDomain}` : `Practice Test ${state.selectedTest?.split('-')[2] || '1'}`}
              </h3>
              <div className="flex items-center gap-2">
                <label className="text-sm font-semibold">Show answers:</label>
                <button
                  onClick={() => setImmediateMode(!state.immediateMode)}
                  className={`px-3 py-1 rounded border-2 border-black text-sm font-semibold ${
                    state.immediateMode ? 'bg-green-300' : 'bg-gray-200'
                  }`}
                  title={state.immediateMode ? 'Show correct answer immediately after selecting' : 'Show answers only at the end of the test'}
                >
                  {state.immediateMode ? 'Immediately' : 'At End'}
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowOverview(!state.showOverview)}
                    className="px-3 py-1 bg-blue-300 border-2 border-black rounded hover:bg-blue-400 font-bold text-sm flex items-center"
                  >
                    <Grid size={16} className="mr-1" />
                    Overview
                  </button>
                  {question.domain && (
                    <span className="text-sm bg-blue-200 px-2 py-1 rounded border border-black">
                      {question.domain}
                    </span>
                  )}
                  {question.difficulty && (
                    <span className={`text-xs px-2 py-1 rounded border border-black font-semibold ${
                      question.difficulty === 'beginner' ? 'bg-green-200 text-green-800' :
                      question.difficulty === 'advanced' ? 'bg-red-200 text-red-800' :
                      'bg-yellow-200 text-yellow-800'
                    }`}>
                      {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
                    </span>
                  )}
                  <span className="text-xs text-gray-600">
                    {state.questionSource === 'api' ? '📂 JSON' : '💾 Cached'}
                  </span>
                </div>
              </div>
              <ProgressBar
                current={state.currentQuestion}
                total={state.currentQuestions.length}
              />
            </div>

            {/* Question */}
            <div className="bg-white p-6 rounded-lg border-4 border-black mb-6 animate-slide-left"
                 style={{ animationDelay: '0.3s' }}>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold flex-1 pr-4">
                  {question.question}
                </h3>
                <button
                  onClick={() => toggleQuestionFlag(question.id)}
                  className={`p-2 rounded-lg border-2 ${
                    state.flaggedQuestions.includes(question.id)
                      ? 'text-red-600 bg-red-100 border-red-300'
                      : 'text-gray-400 hover:text-red-500 hover:bg-red-50 border-gray-300'
                  }`}
                >
                  <Flag size={16} fill={state.flaggedQuestions.includes(question.id) ? "currentColor" : "none"} />
                </button>
              </div>

              {/* Answer Options */}
              <div className="space-y-3">
                {question.options && question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={state.showFeedback || (state.selectedAnswer !== null && !state.immediateMode)}
                    className={`w-full p-4 text-left border-2 border-black rounded-lg transition-all duration-300 hover:scale-[1.01] hover:shadow-md ${
                      state.selectedAnswer === index
                        ? 'bg-blue-200'
                        : 'bg-gray-100 hover:bg-gray-200'
                    } ${state.showFeedback && index === question.correct ? 'bg-green-200 animate-success' : ''} ${
                      state.showFeedback && state.selectedAnswer === index && index !== question.correct ? 'bg-red-200 animate-error' : ''
                    } ${(state.showFeedback || (state.selectedAnswer !== null && !state.immediateMode)) ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <span className="font-bold mr-3">{String.fromCharCode(65 + index)})</span>
                    <span>{option}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Feedback */}
            {state.showFeedback && state.immediateMode && state.selectedAnswer !== null && (
              <div className={`p-4 rounded-lg border-2 border-black mb-6 animate-slide-up ${
                state.selectedAnswer === question.correct ? 'bg-green-100' : 'bg-red-100'
              }`}
                   style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center mb-2">
                  {state.selectedAnswer === question.correct ? (
                    <CheckCircle className="text-green-600 mr-2" size={24} />
                  ) : (
                    <XCircle className="text-red-600 mr-2" size={24} />
                  )}
                  <span className="font-bold">
                    {state.selectedAnswer === question.correct ? 'Correct!' : 'Incorrect'}
                  </span>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {question.explanation || 'No explanation available.'}
                </p>
                {question.reference && (
                  <p className="text-sm text-gray-600 mt-2">
                    Reference: <a href={question.reference} target="_blank" rel="noopener noreferrer" className="underline">
                      Documentation
                    </a>
                  </p>
                )}
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex flex-col gap-3">
              <div className="flex gap-3">
                <button
                  onClick={previousQuestion}
                  disabled={state.currentQuestion <= 0 && !isStudyMode}
                  className={`flex-1 px-4 py-3 border-2 border-black rounded font-bold transition-transform flex items-center justify-center ${
                    state.currentQuestion <= 0 && !isStudyMode
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-pink-300 hover:scale-105'
                  }`}
                >
                  <ArrowLeft size={16} className="mr-2" />
                  Previous
                </button>
                <button
                  onClick={nextQuestion}
                  className="flex-1 px-4 py-3 bg-green-300 border-4 border-black rounded font-bold hover:scale-105 transition-transform flex items-center justify-center"
                >
                  {state.currentQuestion < state.currentQuestions.length - 1 ? 'Next' : (isStudyMode ? 'Restart' : 'Finish')}
                  <ChevronRight className="inline ml-2" size={16} />
                </button>
              </div>

              {isStudyMode ? (
                <div className="flex gap-3">
                  <button
                    onClick={backToDomainSelection}
                    className="flex-1 px-4 py-3 bg-yellow-300 border-2 border-black rounded hover:bg-yellow-400 hover:scale-105 transition-all duration-300 flex items-center justify-center"
                  >
                    <BookOpen size={16} className="mr-2" />
                    Back to Domains
                  </button>
                  <button
                    onClick={exitTest}
                    className="flex-1 px-4 py-3 bg-gray-300 border-2 border-black rounded hover:bg-gray-400 hover:scale-105 transition-all duration-300 flex items-center justify-center"
                  >
                    <X size={16} className="mr-2" />
                    Exit Study
                  </button>
                </div>
              ) : (
                <button
                  onClick={exitTest}
                  className="w-full px-4 py-3 bg-gray-300 border-2 border-black rounded hover:bg-gray-400 hover:scale-105 transition-all duration-300 flex items-center justify-center"
                >
                  <X size={16} className="mr-2" />
                  Exit Test
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});