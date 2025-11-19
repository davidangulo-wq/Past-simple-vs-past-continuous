import React, { useState, useRef, useEffect } from 'react';
import { Question, Tense } from '../types';
import { Check, X, ArrowRight, HelpCircle, Type, MousePointerClick, Keyboard } from 'lucide-react';
import clsx from 'clsx';

interface QuizCardProps {
  question: Question;
  currentNumber: number;
  totalQuestions: number;
  onAnswer: (isCorrect: boolean) => void;
}

const QuizCard: React.FC<QuizCardProps> = ({ question, currentNumber, totalQuestions, onAnswer }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [textInput, setTextInput] = useState<string>('');
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input on mount if text type
  useEffect(() => {
    if (question.type === 'text' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [question.type]);

  const handleOptionClick = (option: string) => {
    if (hasSubmitted) return;
    setSelectedOption(option);
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (hasSubmitted) return;
    
    if (question.type === 'text') {
      if (!textInput.trim()) return;
    } else {
      if (!selectedOption) return;
    }
    
    setHasSubmitted(true);
  };

  const checkIsCorrect = () => {
    if (question.type === 'identify') {
      return selectedOption === question.correctTense;
    }
    if (question.type === 'text') {
      return textInput.trim().toLowerCase() === question.correctAnswer.toLowerCase();
    }
    return selectedOption === question.correctAnswer;
  };

  const handleNext = () => {
    onAnswer(checkIsCorrect());
    setSelectedOption(null);
    setTextInput('');
    setHasSubmitted(false);
  };

  const isCorrect = checkIsCorrect();

  // Determine which icon to show based on type
  const getTaskIcon = () => {
    switch (question.type) {
      case 'text': return <Keyboard className="w-4 h-4" />;
      case 'identify': return <HelpCircle className="w-4 h-4" />;
      default: return <MousePointerClick className="w-4 h-4" />;
    }
  };

  const getTaskInstruction = () => {
    switch (question.type) {
      case 'text': return "Type the correct verb form";
      case 'identify': return "Identify the tense";
      default: return "Choose the correct option";
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm font-medium text-slate-500 mb-2">
          <span>Question {currentNumber} of {totalQuestions}</span>
          <span>{Math.round(((currentNumber - 1) / totalQuestions) * 100)}% Completed</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2.5">
          <div 
            className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500 ease-out" 
            style={{ width: `${((currentNumber - 1) / totalQuestions) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-100">
        <div className="p-8">
          {/* Header with Task Type */}
          <div className="flex items-center justify-between mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold tracking-wide">
              {getTaskIcon()}
              {getTaskInstruction().toUpperCase()}
            </span>
            <span className="text-xs font-bold text-slate-400 tracking-wider">
              VERB: {question.verb.toUpperCase()}
            </span>
          </div>

          {/* Question Area */}
          <div className="mb-8">
            <h3 className="text-2xl md:text-3xl font-medium text-slate-800 leading-relaxed">
              {question.type === 'identify' ? (
                <>
                  {question.sentencePart1}{' '}
                  <span className={clsx(
                    "font-bold transition-colors border-b-4",
                    isCorrect && hasSubmitted ? "text-green-600 border-green-200" :
                    !isCorrect && hasSubmitted ? "text-red-600 border-red-200" :
                    "text-indigo-700 border-indigo-200"
                  )}>
                    {question.correctAnswer}
                  </span>{' '}
                  {question.sentencePart2}
                </>
              ) : (
                <>
                  {question.sentencePart1}{' '}
                  <span className={clsx(
                    "inline-block min-w-[100px] border-b-4 text-center px-2 font-bold transition-colors",
                    !hasSubmitted && "border-slate-300 text-slate-400",
                    hasSubmitted && isCorrect && "border-green-500 text-green-600",
                    hasSubmitted && !isCorrect && "border-red-500 text-red-600"
                  )}>
                    {hasSubmitted 
                      ? (question.type === 'text' ? textInput : selectedOption) 
                      : "_____"}
                  </span>{' '}
                  {question.sentencePart2}
                </>
              )}
            </h3>
          </div>

          {/* Input Area Based on Type */}
          <div className="mb-8">
            {question.type === 'text' && (
              <form onSubmit={handleSubmit} className="w-full">
                <input
                  ref={inputRef}
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  disabled={hasSubmitted}
                  placeholder={`Type the correct form of '${question.verb}'`}
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck="false"
                  className={clsx(
                    "w-full p-4 text-xl border-2 rounded-xl outline-none transition-all",
                    hasSubmitted 
                      ? (isCorrect ? "border-green-500 bg-green-50 text-green-900" : "border-red-500 bg-red-50 text-red-900")
                      : "border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                  )}
                />
                {!hasSubmitted && (
                  <p className="mt-2 text-sm text-slate-500">Press Enter to submit</p>
                )}
              </form>
            )}

            {question.type !== 'text' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(question.type === 'identify' 
                  ? [Tense.PAST_SIMPLE, Tense.PAST_CONTINUOUS] 
                  : question.options
                ).map((option) => {
                  let buttonStyle = "border-slate-200 hover:border-indigo-400 hover:bg-indigo-50 text-slate-700";
                  
                  const targetAnswer = question.type === 'identify' ? question.correctTense : question.correctAnswer;

                  if (hasSubmitted) {
                    if (option === targetAnswer) {
                      buttonStyle = "bg-green-100 border-green-500 text-green-800 ring-1 ring-green-500";
                    } else if (option === selectedOption && option !== targetAnswer) {
                      buttonStyle = "bg-red-100 border-red-500 text-red-800";
                    } else {
                      buttonStyle = "opacity-50 border-slate-100 bg-slate-50 text-slate-400 cursor-not-allowed";
                    }
                  } else if (selectedOption === option) {
                    buttonStyle = "border-indigo-600 bg-indigo-50 text-indigo-900 ring-1 ring-indigo-600";
                  }

                  return (
                    <button
                      key={option}
                      onClick={() => handleOptionClick(option)}
                      disabled={hasSubmitted}
                      className={`py-4 px-6 rounded-xl border-2 text-lg font-medium transition-all duration-200 ${buttonStyle}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Actions & Feedback */}
          <div className="min-h-[80px] flex items-end justify-end">
            {!hasSubmitted ? (
              <button
                onClick={() => handleSubmit()}
                disabled={question.type === 'text' ? !textInput.trim() : !selectedOption}
                className={clsx(
                  "flex items-center gap-2 px-8 py-3 rounded-lg font-bold text-white transition-all",
                  (question.type === 'text' ? textInput.trim() : selectedOption)
                    ? "bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:translate-y-[-1px]" 
                    : "bg-slate-300 cursor-not-allowed"
                )}
              >
                Check Answer
              </button>
            ) : (
              <div className="w-full animate-in slide-in-from-bottom-4 duration-300">
                <div className={clsx(
                  "p-4 rounded-lg mb-4 flex items-start gap-3",
                  isCorrect ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
                )}>
                  {isCorrect 
                    ? <Check className="w-6 h-6 text-green-600 shrink-0" /> 
                    : <X className="w-6 h-6 text-red-600 shrink-0" />
                  }
                  <div className="flex-1">
                    <h4 className={clsx("font-bold mb-1", isCorrect ? "text-green-800" : "text-red-800")}>
                      {isCorrect ? "Correct! +0.5 Points" : "Not quite."}
                    </h4>
                    {!isCorrect && question.type === 'text' && (
                      <p className="text-sm text-red-700 mb-2">
                        Correct answer: <span className="font-bold">{question.correctAnswer}</span>
                      </p>
                    )}
                    <p className="text-sm text-slate-700">{question.explanation}</p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-lg font-bold shadow-lg transition-all"
                  >
                    Next Question <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizCard;