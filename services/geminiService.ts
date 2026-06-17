import { GoogleGenAI, Type, Schema } from "@google/genai";
import { JLPTLevel, LessonData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const lessonSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    theme: {
      type: Type.STRING,
      description: "A short, engaging theme for this mini-lesson (e.g., 'At the Train Station', 'Business Email').",
    },
    vocabulary: {
      type: Type.ARRAY,
      description: "List of 5 vocabulary words relevant to the level and theme.",
      items: {
        type: Type.OBJECT,
        properties: {
          kanji: { type: Type.STRING, description: "The word in Kanji (or Kana if usually written in Kana)." },
          reading: { type: Type.STRING, description: "Reading in Hiragana/Katakana." },
          meaning: { type: Type.STRING, description: "Meaning in Korean." },
          exampleSentence: { type: Type.STRING, description: "A Japanese example sentence using the word." },
          exampleTranslation: { type: Type.STRING, description: "Korean translation of the example sentence." },
        },
        required: ["kanji", "reading", "meaning", "exampleSentence", "exampleTranslation"],
      },
    },
    grammar: {
      type: Type.OBJECT,
      description: "One key grammar point for this level.",
      properties: {
        title: { type: Type.STRING, description: "The grammar pattern (e.g., 〜てもいい)." },
        usage: { type: Type.STRING, description: "How to form it (e.g., Verb Te-form + もいい)." },
        explanation: { type: Type.STRING, description: "Explanation of meaning and nuance in Korean." },
        example: { type: Type.STRING, description: "An example sentence using this grammar." },
      },
      required: ["title", "usage", "explanation", "example"],
    },
    quiz: {
      type: Type.ARRAY,
      description: "3 multiple choice questions based on the vocabulary and grammar of this lesson.",
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING, description: "The quiz question (can be fill-in-the-blank or reading check)." },
          options: { type: Type.ARRAY, items: { type: Type.STRING }, description: "4 possible answers." },
          answerIndex: { type: Type.INTEGER, description: "The index of the correct answer (0-3)." },
          explanation: { type: Type.STRING, description: "Brief explanation of why the answer is correct in Korean." },
        },
        required: ["question", "options", "answerIndex", "explanation"],
      },
    },
  },
  required: ["theme", "vocabulary", "grammar", "quiz"],
};

export const generateLesson = async (level: JLPTLevel): Promise<LessonData> => {
  const modelId = "gemini-2.5-flash";
  
  const prompt = `
    Create a Japanese language study lesson for JLPT Level ${level}.
    The user is a Korean speaker learning Japanese.
    
    1. Select a specific, practical theme suitable for this difficulty level.
    2. Provide 5 useful vocabulary words.
    3. Explain 1 key grammar point.
    4. Create 3 quiz questions testing this new knowledge.
    
    Ensure all translations and explanations are in Korean.
    Ensure the difficulty matches strictly to JLPT ${level}.
    For N5, use simple structures. For N1, use advanced, abstract concepts.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: lessonSchema,
        systemInstruction: "You are an expert Japanese language teacher known for clear, concise explanations and encouraging tone.",
      },
    });

    const text = response.text;
    if (!text) {
        throw new Error("No response from Gemini");
    }
    
    return JSON.parse(text) as LessonData;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
