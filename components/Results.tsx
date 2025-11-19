import React from 'react';
import { Trophy, RefreshCcw, Star } from 'lucide-react';
import { TOTAL_POINTS_POSSIBLE } from '../constants';

interface ResultsProps {
  score: number;
  onRestart: () => void;
}

const Results: React.FC<ResultsProps> = ({ score, onRestart }) => {
  const percentage = (score / TOTAL_POINTS_POSSIBLE) * 100;
  
  let message = "";
  let colorClass = "";

  if (percentage >= 90) {
    message = "Outstanding! You are a grammar master!";
    colorClass = "text-yellow-500";
  } else if (percentage >= 70) {
    message = "Great job! You have a solid understanding.";
    colorClass = "text-indigo-500";
  } else if (percentage >= 50) {
    message = "Good effort! Keep practicing to improve.";
    colorClass = "text-blue-500";
  } else {
    message = "Don't give up! Review the rules and try again.";
    colorClass = "text-slate-500";
  }

  return (
    <div className="max-w-md mx-auto p-6 text-center animate-in zoom-in duration-500">
      <div className="bg-white rounded-3xl shadow-2xl p-8 relative overflow-hidden">
        {/* Confetti/Decoration background effect */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-indigo-50 to-white -z-10"></div>

        <div className="mb-6 relative inline-block">
          <div className="bg-yellow-100 p-6 rounded-full">
            <Trophy className="w-16 h-16 text-yellow-600" />
          </div>
          {percentage === 100 && (
             <Star className="w-8 h-8 text-yellow-400 absolute -top-2 -right-2 fill-yellow-400 animate-bounce" />
          )}
        </div>

        <h2 className="text-3xl font-black text-slate-900 mb-2">Quiz Complete!</h2>
        <p className="text-slate-500 mb-8">Here is your final result</p>

        <div className="mb-8">
          <div className="text-6xl font-black text-slate-900 mb-2">
            {score}<span className="text-2xl text-slate-400 font-medium">/{TOTAL_POINTS_POSSIBLE}</span>
          </div>
          <p className={`font-bold text-lg ${colorClass}`}>
            {message}
          </p>
        </div>

        <div className="bg-slate-50 rounded-xl p-4 mb-8 border border-slate-100">
          <div className="flex justify-between text-sm text-slate-600 mb-2">
            <span>Accuracy</span>
            <span className="font-bold">{percentage}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-3">
            <div 
              className={`h-3 rounded-full ${percentage >= 70 ? 'bg-green-500' : percentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`} 
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>

        <button
          onClick={onRestart}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-4 px-6 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl"
        >
          <RefreshCcw className="w-5 h-5" />
          Try Again
        </button>
      </div>
    </div>
  );
};

export default Results;