import { TestProvider, useTestContext } from './contexts/TestContext';
import { useErrorBoundary } from './hooks/useErrorBoundary';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { LoadingSpinner } from './components/common/LoadingSpinner';
import { MainMenu } from './components/MainMenu';
import { DomainSelection } from './components/DomainSelection';
import { PracticeTestSelection } from './components/PracticeTestSelection';
import { QuestionDisplay } from './components/test/QuestionDisplay';
import { TestComplete } from './components/test/TestComplete';
import { TestOverview } from './components/test/TestOverview';

function AppContent() {
  const { state } = useTestContext();
  const { hasError, errorMessage, resetError } = useErrorBoundary();

  // Error boundary
  if (hasError) {
    return <ErrorBoundary hasError={hasError} errorMessage={errorMessage} onReset={resetError} />;
  }

  // Loading state
  if (state.isLoadingTest) {
    const loadingSubtitle = state.selectedDomain
      ? 'Fetching your study questions'
      : 'Fetching your practice questions';

    return <LoadingSpinner subtitle={loadingSubtitle} />;
  }

  // Test complete view (both test and study modes)
  if ((state.currentView === 'test' || state.currentView === 'study') && state.testComplete) {
    return (
      <>
        <TestComplete />
        <TestOverview />
      </>
    );
  }

  // Main content based on current view
  let mainContent;
  switch (state.currentView) {
    case 'menu':
      mainContent = <MainMenu />;
      break;
    case 'domains':
      mainContent = <DomainSelection />;
      break;
    case 'practice-tests':
      mainContent = <PracticeTestSelection />;
      break;
    case 'test':
    case 'study':
      if (state.currentQuestions.length > 0) {
        mainContent = <QuestionDisplay />;
      } else {
        mainContent = <MainMenu />;
      }
      break;
    default:
      mainContent = <MainMenu />;
  }

  return (
    <>
      {mainContent}
      <TestOverview />
    </>
  );
}

function App() {
  return (
    <TestProvider>
      <AppContent />
    </TestProvider>
  );
}

export default App;