import React, { useState, useCallback } from 'react';
import Introduction from './components/Introduction';
import QuizCard from './components/QuizCard';
import Results from './components/Results';
import { QUESTIONS, POINTS_PER_QUESTION } from './constants';
import { AppState } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);

  const handleStartQuiz = useCallback(() => {
    setAppState('quiz');
    setCurrentQuestionIndex(0);
    setScore(0);
  }, []);

  const handleAnswer = useCallback((isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + POINTS_PER_QUESTION);
    }

    // Delay moving to next step slightly handled by UI component, 
    // but here we physically change the index
    const nextIndex = currentQuestionIndex + 1;
    
    if (nextIndex < QUESTIONS.length) {
      setCurrentQuestionIndex(nextIndex);
    } else {
      setAppState('results');
    }
  }, [currentQuestionIndex]);

  const handleRestart = useCallback(() => {
    setAppState('intro');
    setScore(0);
    setCurrentQuestionIndex(0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 py-8 md:py-12 px-4">
      <header className="text-center mb-8 md:mb-12">
        <h1 className="text-2xl md:text-3xl font-bold text-indigo-900 tracking-tight">
          🇬🇧 English Grammar Practice
        </h1>
        <p className="text-indigo-600/80 text-sm font-medium">1º ESO Review</p>
      </header>

      <main>
        {appState === 'intro' && (
          <Introduction onStart={handleStartQuiz} />
        )}

        {appState === 'quiz' && (
          // Use key to force re-render of QuizCard on question change to reset local state
          <QuizCard 
            key={currentQuestionIndex}
            question={QUESTIONS[currentQuestionIndex]} 
            currentNumber={currentQuestionIndex + 1}
            totalQuestions={QUESTIONS.length}
            onAnswer={handleAnswer}
          />
        )}

        {appState === 'results' && (
          <Results score={score} onRestart={handleRestart} />
        )}
      </main>

      <footer className="mt-12 text-center text-slate-400 text-xs">
        <p>© {new Date().getFullYear()} English Department. Past Simple vs Past Continuous.</p>
      </footer>
    </div>
  );
};

export default App;