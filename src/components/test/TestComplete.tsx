import { RotateCcw, Grid } from 'lucide-react';
import { BadgeWatermark } from '../common/BadgeWatermark';
import { useTestContext } from '../../contexts/TestContext';
import { useTestActions } from '../../hooks/useTestActions';
import { PASSING_SCORE } from '../../services/constants';

export function TestComplete() {
  const { state } = useTestContext();
  const { exitTest, setView, setShowOverview } = useTestActions();

  const isPassing = state.progress.percentage >= PASSING_SCORE;

  return (
    <div className="min-h-screen relative bg-pink-400">
      <BadgeWatermark opacity={isPassing ? 0.25 : 0.18} size={180} count={8} />

      <div className="container mx-auto p-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-yellow-100 rounded-lg p-6 border-4 border-black">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">Test Complete!</h2>
              <div className="text-6xl font-bold mb-4" style={{ color: isPassing ? '#22c55e' : '#ef4444' }}>
                {state.progress.percentage}%
              </div>
              <p className="text-xl">
                {state.progress.correct} out of {state.progress.total} questions correct
              </p>

              {isPassing && (
                <div className="mt-4 p-3 bg-green-100 border-2 border-green-500 rounded-lg inline-block">
                  <span className="text-2xl">🏆</span>
                  <span className="font-bold text-green-700 ml-2">Ready for Databricks Certification!</span>
                </div>
              )}
            </div>

            <div className="bg-white p-6 rounded-lg border-2 border-black mb-8">
              <h3 className="font-bold text-lg mb-4">Performance Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Test:</span>
                  <span className="font-semibold">{state.selectedTest}</span>
                </div>
                <div className="flex justify-between">
                  <span>Passing Score:</span>
                  <span className={isPassing ? 'text-green-600 font-bold' : 'text-red-600'}>
                    {isPassing ? 'PASS ✓' : 'NEEDS IMPROVEMENT'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Questions Source:</span>
                  <span className="font-semibold">
                    {state.questionSource === 'api' ? '📂 Local JSON' : '💾 Cached'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button
                onClick={() => setShowOverview(true)}
                className="w-full px-6 py-3 bg-blue-300 border-4 border-black rounded-lg font-bold hover:scale-105 transition-transform"
              >
                <Grid className="inline mr-2" size={20} />
                Review Questions
              </button>
              <button
                onClick={exitTest}
                className="w-full px-6 py-3 bg-green-300 border-4 border-black rounded-lg font-bold hover:scale-105 transition-transform"
              >
                <RotateCcw className="inline mr-2" size={20} />
                Take Another Test
              </button>
              <button
                onClick={() => setView('menu')}
                className="w-full px-6 py-3 bg-gray-300 border-4 border-black rounded-lg font-bold hover:scale-105 transition-transform"
              >
                Back to Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}