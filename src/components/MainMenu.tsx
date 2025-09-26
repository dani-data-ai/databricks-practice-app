import React from 'react';
import { BookOpen, Target, BarChart3, Volume2, VolumeX } from 'lucide-react';
import { BadgeWatermark } from './common/BadgeWatermark';
import { useTestContext } from '../contexts/TestContext';
import { useTestActions } from '../hooks/useTestActions';
import { soundEffects } from '../utils/soundEffects';

export const MainMenu = React.memo(function MainMenu() {
  const { state } = useTestContext();
  const { setView, startPracticeTest, clearAllCache } = useTestActions();

  const [showClearSuccess, setShowClearSuccess] = React.useState(false);
  const [soundEnabled, setSoundEnabled] = React.useState(soundEffects.isEnabled());

  return (
    <div className="min-h-screen relative bg-pink-400 animate-fade-in">
      <BadgeWatermark opacity={0.2} size={160} count={10} />

      <div className="container mx-auto p-4 relative z-10 animate-slide-up"
           style={{ animationDelay: '0.2s' }}>
        <div className="text-center mb-6">
          <div className="inline-block p-4 mb-4 bg-gray-800 border-4 border-gray-900 animate-bounce-in"
               style={{ animationDelay: '0.4s' }}>
            <h1 className="text-2xl font-bold text-white tracking-wider">
              DATABRICKS DATA ENGINEER
            </h1>
            <h2 className="text-lg text-white tracking-wider">
              ASSOCIATE PRACTICE TEST
            </h2>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-yellow-100 rounded-t-3xl p-6 border-4 border-black">
            <div className="bg-blue-300 rounded-lg p-4 mb-6 border-4 border-black">
              <div className="text-center mb-4">
                <BookOpen className="mx-auto mb-2" size={32} />
                <h3 className="text-xl font-bold text-gray-800">Choose Your Mode</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  onClick={() => {
                    soundEffects.playClick();
                    startPracticeTest('practice-test-1');
                  }}
                  className="p-4 rounded-lg border-4 border-black font-bold bg-pink-300 hover:scale-105 hover:shadow-lg transition-all duration-300 relative disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 animate-slide-up"
                  style={{ animationDelay: '0.6s' }}
                  disabled={state.isLoadingTest}
                >
                  {state.isLoadingTest ? (
                    <div className="animate-spin mx-auto mb-2 w-6 h-6 border-2 border-gray-800 border-t-transparent rounded-full"></div>
                  ) : (
                    <Target className="mx-auto mb-2" size={24} />
                  )}
                  <div>{state.isLoadingTest ? 'Loading...' : 'Quick Test'}</div>
                  <div className="text-sm font-normal mt-1">12 Questions</div>
                </button>

                <button
                  onClick={() => {
                    soundEffects.playClick();
                    setView('domains');
                  }}
                  className="p-4 rounded-lg border-4 border-black font-bold bg-yellow-300 hover:scale-105 hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 animate-slide-up"
                  style={{ animationDelay: '0.8s' }}
                  disabled={state.isLoadingTest}
                >
                  <BookOpen className="mx-auto mb-2" size={24} />
                  <div>Study Mode</div>
                  <div className="text-sm font-normal mt-1">By Domain</div>
                </button>

                <button
                  onClick={() => {
                    soundEffects.playClick();
                    setView('practice-tests');
                  }}
                  className="p-4 rounded-lg border-4 border-black font-bold bg-green-300 hover:scale-105 hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 animate-slide-up"
                  style={{ animationDelay: '1.0s' }}
                  disabled={state.isLoadingTest}
                >
                  <BarChart3 className="mx-auto mb-2" size={24} />
                  <div>Practice Tests</div>
                  <div className="text-sm font-normal mt-1">4 Full Tests</div>
                </button>
              </div>

              <div className="mt-4 text-center space-y-2">
                <div className="flex justify-center items-center gap-2">
                  <button
                    onClick={() => {
                      const newState = !soundEnabled;
                      setSoundEnabled(newState);
                      soundEffects.setEnabled(newState);
                      if (newState) soundEffects.playClick();
                    }}
                    className="flex items-center gap-1 text-xs text-gray-600 hover:text-gray-800 transition-colors"
                    disabled={state.isLoadingTest}
                  >
                    {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                    Sound {soundEnabled ? 'On' : 'Off'}
                  </button>

                  <span className="text-gray-400">•</span>

                  <button
                    onClick={() => {
                      try {
                        clearAllCache();
                        setShowClearSuccess(true);
                        setTimeout(() => setShowClearSuccess(false), 3000);
                      } catch (error) {
                        console.error('Failed to clear cache:', error);
                      }
                    }}
                    className="text-xs text-gray-500 underline hover:text-gray-700 transition-colors"
                    disabled={state.isLoadingTest}
                  >
                    Clear Cache
                  </button>
                </div>

                {showClearSuccess && (
                  <div className="mt-2 p-2 bg-green-100 border-2 border-green-500 rounded-lg text-center animate-bounce-in">
                    <p className="text-xs text-green-700">✅ Cache cleared successfully!</p>
                  </div>
                )}
              </div>

              {state.loadError && (
                <div className="mt-4 p-3 bg-red-100 border-2 border-red-500 rounded-lg text-center">
                  <p className="text-sm text-red-700">{state.loadError}</p>
                </div>
              )}
            </div>
          </div>

          <div className="h-8 rounded-b-lg border-4 border-t-0 border-black bg-yellow-100">
            <div className="w-24 h-3 bg-black rounded-full mx-auto mt-2"></div>
          </div>
        </div>
      </div>
    </div>
  );
});