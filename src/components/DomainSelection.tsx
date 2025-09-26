import { ArrowLeft, ChevronRight, Loader2 } from 'lucide-react';
import { BadgeWatermark } from './common/BadgeWatermark';
import { useTestContext } from '../contexts/TestContext';
import { useTestActions } from '../hooks/useTestActions';
import { DOMAIN_MANIFEST } from '../services/constants';

export function DomainSelection() {
  const { state } = useTestContext();
  const { setView, startDomainStudy } = useTestActions();

  return (
    <div className="min-h-screen relative bg-pink-400">
      <BadgeWatermark opacity={0.15} size={140} count={8} />

      <div className="container mx-auto p-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-yellow-100 rounded-lg p-6 border-4 border-black">
            <div className="mb-6">
              <button
                onClick={() => setView('menu')}
                className="mb-4 px-4 py-2 bg-gray-300 border-2 border-black rounded hover:bg-gray-400 flex items-center"
                disabled={state.isLoadingTest}
              >
                <ArrowLeft size={16} className="mr-2" />
                Back to Menu
              </button>

              <h2 className="text-xl font-bold text-center">Study by Domain</h2>
              <p className="text-center text-gray-600 mt-2">
                Focus on specific exam domains
              </p>
            </div>

            <div className="space-y-4">
              {DOMAIN_MANIFEST.map((domain, index) => (
                <button
                  key={domain.id}
                  onClick={() => startDomainStudy(domain.id)}
                  disabled={state.isLoadingTest}
                  className={`w-full p-4 text-left border-4 border-black rounded-lg hover:scale-102 transition-transform relative ${
                    ['bg-blue-300', 'bg-green-300', 'bg-yellow-300', 'bg-pink-300', 'bg-purple-300'][index % 5]
                  } ${state.isLoadingTest ? 'opacity-50' : ''}`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-lg">
                        <span className="text-2xl mr-2">{domain.icon}</span>
                        {domain.name}
                      </h3>
                      <p className="text-sm text-gray-600">{domain.description}</p>
                    </div>
                    {state.isLoadingTest && state.selectedDomain === domain.id ? (
                      <Loader2 className="animate-spin" size={24} />
                    ) : (
                      <ChevronRight size={24} />
                    )}
                  </div>
                </button>
              ))}
            </div>

            {state.loadError && (
              <div className="mt-4 p-3 bg-red-100 border-2 border-red-500 rounded-lg text-center">
                <p className="text-sm text-red-700">{state.loadError}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}