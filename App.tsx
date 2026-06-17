import React, { useState } from 'react';
import { JLPTLevel, LessonData, AppState } from './types';
import { generateLesson } from './services/geminiService';
import { LevelSelector } from './components/LevelSelector';
import { LessonView } from './components/LessonView';
import { QuizView } from './components/QuizView';
import { Loader2, RefreshCw, Trophy, Home, AlertCircle } from 'lucide-react';

export default function App() {
  const [state, setState] = useState<AppState>({
    currentLevel: null,
    lessonData: null,
    isLoading: false,
    view: 'home',
    quizScore: 0,
    error: null,
  });

  const handleLevelSelect = async (level: JLPTLevel) => {
    setState(prev => ({ ...prev, isLoading: true, currentLevel: level, error: null }));
    try {
      const data = await generateLesson(level);
      setState(prev => ({ 
        ...prev, 
        isLoading: false, 
        lessonData: data, 
        view: 'lesson' 
      }));
    } catch (error) {
      console.error(error);
      setState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: "수업을 생성하는 중에 문제가 발생했습니다. 잠시 후 다시 시도해주세요." 
      }));
    }
  };

  const handleStartQuiz = () => {
    setState(prev => ({ ...prev, view: 'quiz', quizScore: 0 }));
  };

  const handleQuizComplete = (finalScore: number) => {
    setState(prev => ({ ...prev, quizScore: finalScore, view: 'result' }));
  };

  const resetApp = () => {
    setState({
      currentLevel: null,
      lessonData: null,
      isLoading: false,
      view: 'home',
      quizScore: 0,
      error: null
    });
  };

  const retryLesson = () => {
      if (state.currentLevel) {
          handleLevelSelect(state.currentLevel);
      }
  };

  // Loading View
  if (state.isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center max-w-sm w-full text-center">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-indigo-200 rounded-full animate-ping opacity-20"></div>
            <Loader2 className="h-12 w-12 text-indigo-600 animate-spin relative z-10" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">AI 선생님이 준비 중입니다</h3>
          <p className="text-slate-500 text-sm">
            {state.currentLevel} 레벨에 맞는 단어와 문제를 생성하고 있습니다...
          </p>
        </div>
      </div>
    );
  }

  // Error View
  if (state.error) {
      return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center max-w-sm w-full text-center border-l-4 border-red-500">
                <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
                <h3 className="text-lg font-bold text-slate-800 mb-2">오류 발생</h3>
                <p className="text-slate-500 mb-6">{state.error}</p>
                <div className="flex gap-3 w-full">
                    <button onClick={resetApp} className="flex-1 px-4 py-2 border border-slate-300 rounded-lg text-slate-600 font-medium hover:bg-slate-50">홈으로</button>
                    <button onClick={retryLesson} className="flex-1 px-4 py-2 bg-indigo-600 rounded-lg text-white font-medium hover:bg-indigo-700">재시도</button>
                </div>
            </div>
        </div>
      )
  }

  // Result View
  if (state.view === 'result' && state.lessonData) {
    const totalQuestions = state.lessonData.quiz.length;
    const isPerfect = state.quizScore === totalQuestions;
    
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 animate-fade-in">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-md w-full text-center relative">
          <div className={`h-32 ${isPerfect ? 'bg-emerald-500' : 'bg-indigo-600'} flex items-center justify-center`}>
            <Trophy className="text-white w-16 h-16 drop-shadow-lg" />
          </div>
          <div className="p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-1">학습 완료!</h2>
            <p className="text-slate-500 mb-6">오늘의 학습 결과입니다</p>
            
            <div className="bg-slate-50 rounded-2xl p-6 mb-8 border border-slate-100">
              <span className="block text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Total Score</span>
              <div className="flex items-baseline justify-center gap-1">
                <span className={`text-5xl font-extrabold ${isPerfect ? 'text-emerald-500' : 'text-indigo-600'}`}>{state.quizScore}</span>
                <span className="text-2xl text-slate-400 font-bold">/ {totalQuestions}</span>
              </div>
            </div>

            <div className="space-y-3">
              <button 
                onClick={resetApp}
                className="w-full flex justify-center items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white font-bold py-3.5 rounded-xl transition-all"
              >
                <Home size={18} /> 다른 레벨 선택
              </button>
              <button 
                onClick={() => handleLevelSelect(state.currentLevel!)}
                className="w-full flex justify-center items-center gap-2 bg-white border-2 border-slate-200 hover:border-indigo-500 text-slate-700 hover:text-indigo-600 font-bold py-3.5 rounded-xl transition-all"
              >
                <RefreshCw size={18} /> 같은 레벨, 새로운 문제
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main Render
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      {state.view === 'home' && (
        <LevelSelector onSelect={handleLevelSelect} disabled={state.isLoading} />
      )}
      
      {state.view === 'lesson' && state.lessonData && (
        <LessonView 
          data={state.lessonData} 
          onStartQuiz={handleStartQuiz} 
          onBack={resetApp} 
        />
      )}

      {state.view === 'quiz' && state.lessonData && (
        <QuizView 
          questions={state.lessonData.quiz} 
          onComplete={handleQuizComplete} 
        />
      )}
    </div>
  );
}
