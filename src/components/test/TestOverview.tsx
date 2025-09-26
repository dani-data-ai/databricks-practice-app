import { X, Flag } from 'lucide-react';
import { useTestContext } from '../../contexts/TestContext';
import { useTestActions } from '../../hooks/useTestActions';

interface QuestionStatus {
  status: 'correct' | 'incorrect' | 'unanswered';
  isFlagged: boolean;
  selectedOption?: number;
  correctOption?: number;
}

export function TestOverview() {
  const { state } = useTestContext();
  const { jumpToQuestion, setShowOverview } = useTestActions();

  if (!state.showOverview || state.currentQuestions.length === 0) {
    return null;
  }

  const getQuestionStatus = (questionIndex: number): QuestionStatus => {
    const questionId = state.currentQuestions[questionIndex]?.id;
    const answer = state.answers.find(a => a.questionId === questionId);
    const isFlagged = state.flaggedQuestions.includes(questionId);

    if (!answer) return { status: 'unanswered', isFlagged };
    return {
      status: answer.isCorrect ? 'correct' : 'incorrect',
      isFlagged,
      selectedOption: answer.selected,
      correctOption: answer.correct
    };
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg border-4 border-black p-6 max-w-4xl w-full max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Test Overview</h3>
          <button
            onClick={() => setShowOverview(false)}
            className="p-2 bg-red-300 border-2 border-black rounded hover:bg-red-400"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-4 p-3 bg-gray-100 rounded border">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-600">
                {state.answers.filter(a => a && a.isCorrect).length}
              </div>
              <div className="text-sm">Correct</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600">
                {state.answers.filter(a => a && !a.isCorrect).length}
              </div>
              <div className="text-sm">Incorrect</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-600">
                {state.currentQuestions.length - state.answers.length}
              </div>
              <div className="text-sm">Unanswered</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-10 sm:grid-cols-8 md:grid-cols-10 gap-2 mb-4">
          {state.currentQuestions.map((q, index) => {
            const status = getQuestionStatus(index);
            return (
              <button
                key={q.id || index}
                onClick={() => jumpToQuestion(index)}
                className={`relative p-2 text-xs font-bold rounded border-2 border-black hover:scale-105 transition-transform min-h-[32px] ${
                  index === state.currentQuestion ? 'ring-2 ring-blue-500' : ''
                } ${
                  status.status === 'correct'
                    ? 'bg-green-300'
                    : status.status === 'incorrect'
                    ? 'bg-red-300'
                    : 'bg-gray-200'
                }`}
              >
                {index + 1}
                {status.isFlagged && (
                  <Flag
                    size={8}
                    className="absolute -top-1 -right-1 text-red-600"
                    fill="currentColor"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-4 text-xs text-gray-600">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-green-300 border border-black rounded"></div>
              <span>Correct</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-red-300 border border-black rounded"></div>
              <span>Incorrect</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-gray-200 border border-black rounded"></div>
              <span>Unanswered</span>
            </div>
            <div className="flex items-center gap-1">
              <Flag size={12} className="text-red-600" fill="currentColor" />
              <span>Flagged</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}