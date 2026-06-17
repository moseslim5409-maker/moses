import { Type } from "@google/genai";

export enum JLPTLevel {
  N5 = "N5",
  N4 = "N4",
  N3 = "N3",
  N2 = "N2",
  N1 = "N1"
}

export interface Vocabulary {
  kanji: string;
  reading: string; // Hiragana/Katakana
  meaning: string;
  exampleSentence: string;
  exampleTranslation: string;
}

export interface GrammarPoint {
  title: string;
  usage: string;
  explanation: string;
  example: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface LessonData {
  theme: string;
  vocabulary: Vocabulary[];
  grammar: GrammarPoint;
  quiz: QuizQuestion[];
}

export interface AppState {
  currentLevel: JLPTLevel | null;
  lessonData: LessonData | null;
  isLoading: boolean;
  view: 'home' | 'lesson' | 'quiz' | 'result';
  quizScore: number;
  error: string | null;
}
