import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { CheckCircle, XCircle, ArrowRight, RotateCcw } from 'lucide-react';

interface QuizViewProps {
  questions: QuizQuestion[];
  onComplete: (score: number) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ questions, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentIndex];

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === currentQuestion.answerIndex) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      onComplete(score + (selectedOption === currentQuestion.answerIndex ? 0 : 0)); // Score is already updated in handleOptionClick
    }
  };

  const getOptionStyle = (index: number) => {
    if (!isAnswered) {
      return "bg-white border-slate-200 hover:border-indigo-400 hover:bg-indigo-50 text-slate-700";
    }
    
    // Correct Answer
    if (index === currentQuestion.answerIndex) {
      return "bg-emerald-100 border-emerald-500 text-emerald-800 font-medium";
    }
    
    // Wrong Selection
    if (index === selectedOption && index !== currentQuestion.answerIndex) {
      return "bg-red-100 border-red-500 text-red-800";
    }

    return "bg-slate-50 border-slate-200 text-slate-400 opacity-50";
  };

  return (
    <div className="max-w-2xl mx-auto p-6 flex flex-col min-h-screen justify-center animate-fade-in">
      {/* Progress Bar */}
      <div className="w-full bg-slate-200 h-2 rounded-full mb-8 overflow-hidden">
        <div 
          className="bg-indigo-600 h-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        ></div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <span className="text-sm font-bold text-indigo-500 tracking-wider">QUESTION {currentIndex + 1} / {questions.length}</span>
            <span className="text-slate-400 text-sm">점수: {score}</span>
          </div>
          
          <h2 className="text-2xl font-bold text-slate-800 mb-8 leading-snug">
            {currentQuestion.question}
          </h2>

          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionClick(idx)}
                disabled={isAnswered}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${getOptionStyle(idx)}`}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {isAnswered && idx === currentQuestion.answerIndex && <CheckCircle size={20} className="text-emerald-600" />}
                  {isAnswered && idx === selectedOption && idx !== currentQuestion.answerIndex && <XCircle size={20} className="text-red-600" />}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Explanation & Next Button */}
        {isAnswered && (
          <div className="bg-slate-50 p-6 border-t border-slate-200 animate-slide-up">
            <div className="mb-4">
               <h4 className="font-bold text-slate-700 mb-1 flex items-center">
                 {selectedOption === currentQuestion.answerIndex ? 
                    <span className="text-emerald-600 flex items-center gap-1">정답입니다!</span> : 
                    <span className="text-red-600 flex items-center gap-1">오답입니다.</span>
                 }
               </h4>
               <p className="text-slate-600 text-sm leading-relaxed">{currentQuestion.explanation}</p>
            </div>
            <button
              onClick={handleNext}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-md transition-colors flex justify-center items-center gap-2"
            >
              {currentIndex < questions.length - 1 ? "다음 문제" : "결과 보기"} <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
