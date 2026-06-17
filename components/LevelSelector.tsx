import React from 'react';
import { JLPTLevel } from '../types';
import { BookOpen, GraduationCap, Zap, Star, Award } from 'lucide-react';

interface LevelSelectorProps {
  onSelect: (level: JLPTLevel) => void;
  disabled: boolean;
}

const levels = [
  { id: JLPTLevel.N5, title: "N5 - 입문", desc: "기본적인 일본어 이해", color: "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-200", icon: <Star size={24} /> },
  { id: JLPTLevel.N4, title: "N4 - 초급", desc: "일상적인 회화 이해", color: "bg-teal-100 text-teal-700 border-teal-200 hover:bg-teal-200", icon: <BookOpen size={24} /> },
  { id: JLPTLevel.N3, title: "N3 - 중급", desc: "일상적인 장면에서의 구체적인 이해", color: "bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200", icon: <Zap size={24} /> },
  { id: JLPTLevel.N2, title: "N2 - 상급", desc: "다양한 장면에서의 폭넓은 이해", color: "bg-indigo-100 text-indigo-700 border-indigo-200 hover:bg-indigo-200", icon: <GraduationCap size={24} /> },
  { id: JLPTLevel.N1, title: "N1 - 최상급", desc: "논리적이고 추상적인 고도의 이해", color: "bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-200", icon: <Award size={24} /> },
];

export const LevelSelector: React.FC<LevelSelectorProps> = ({ onSelect, disabled }) => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-slate-800 mb-4 tracking-tight">
          <span className="text-red-500">일본어</span> 마스터 AI
        </h1>
        <p className="text-lg text-slate-600">오늘 공부할 JLPT 레벨을 선택해주세요. AI가 맞춤형 수업을 준비합니다.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {levels.map((lvl) => (
          <button
            key={lvl.id}
            onClick={() => onSelect(lvl.id)}
            disabled={disabled}
            className={`
              relative flex flex-col items-center p-8 rounded-2xl border-2 transition-all duration-300 transform hover:-translate-y-1 shadow-sm hover:shadow-lg
              ${lvl.color}
              ${disabled ? 'opacity-50 cursor-not-allowed transform-none hover:shadow-sm' : ''}
            `}
          >
            <div className="mb-4 p-3 bg-white bg-opacity-60 rounded-full shadow-inner">
              {lvl.icon}
            </div>
            <h3 className="text-2xl font-bold mb-2">{lvl.title}</h3>
            <p className="text-sm font-medium opacity-80 text-center">{lvl.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
};
