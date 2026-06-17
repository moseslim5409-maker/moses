import React from 'react';
import { LessonData } from '../types';
import { ArrowRight, Book, Lightbulb } from 'lucide-react';

interface LessonViewProps {
  data: LessonData;
  onStartQuiz: () => void;
  onBack: () => void;
}

export const LessonView: React.FC<LessonViewProps> = ({ data, onStartQuiz, onBack }) => {
  return (
    <div className="max-w-3xl mx-auto p-4 pb-24 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <button onClick={onBack} className="text-sm text-slate-400 hover:text-slate-600 mb-2 font-medium">
          ← 레벨 선택으로 돌아가기
        </button>
        <h2 className="text-sm font-bold text-indigo-500 uppercase tracking-wider mb-1">오늘의 테마</h2>
        <h1 className="text-3xl font-extrabold text-slate-800">{data.theme}</h1>
      </div>

      {/* Grammar Section */}
      <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-6 shadow-md border border-indigo-100">
        <div className="flex items-center space-x-2 mb-4">
          <Lightbulb className="text-indigo-600" />
          <h2 className="text-xl font-bold text-slate-800">문법 포인트: <span className="text-indigo-600">{data.grammar.title}</span></h2>
        </div>
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl border border-indigo-50">
            <span className="text-xs font-bold text-indigo-400 block mb-1">접속 형태</span>
            <p className="text-slate-700 font-medium font-mono text-sm">{data.grammar.usage}</p>
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 block mb-1">설명</span>
            <p className="text-slate-700 leading-relaxed">{data.grammar.explanation}</p>
          </div>
          <div className="bg-indigo-600 text-white p-4 rounded-xl shadow-sm">
            <span className="text-xs font-bold text-indigo-200 block mb-1">예문</span>
            <p className="text-lg font-medium">{data.grammar.example}</p>
          </div>
        </div>
      </div>

      {/* Vocabulary Section */}
      <div>
        <div className="flex items-center space-x-2 mb-4 px-2">
          <Book className="text-emerald-600" />
          <h2 className="text-xl font-bold text-slate-800">주요 단어</h2>
        </div>
        <div className="grid gap-4">
          {data.vocabulary.map((word, idx) => (
            <div key={idx} className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:border-emerald-300 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="flex items-baseline space-x-3">
                    <span className="text-2xl font-bold text-slate-800">{word.kanji}</span>
                    <span className="text-sm text-slate-500 font-medium bg-slate-100 px-2 py-0.5 rounded-full">{word.reading}</span>
                  </div>
                  <p className="text-emerald-600 font-medium mt-1">{word.meaning}</p>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-100">
                <p className="text-slate-700 mb-1">{word.exampleSentence}</p>
                <p className="text-sm text-slate-400">{word.exampleTranslation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-slate-200 flex justify-center z-10">
        <button
          onClick={onStartQuiz}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
        >
          <span>퀴즈 풀기</span>
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};
