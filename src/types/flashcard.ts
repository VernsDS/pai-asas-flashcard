export type SubjectId = 'pai' | 'mtk';

export type QuestionType = 'pg' | 'pgk' | 'bs' | 'essay';

export interface MaterialVerse {
  label: string;
  arabic: string;
  translation: string;
}

export interface MaterialTable {
  headers: string[];
  rows: string[][];
}

export interface MaterialSection {
  id: string;
  title: string;
  summary: string;
  points: string[];
  verses?: MaterialVerse[];
  table?: MaterialTable;
  bookRef: string;
}

export interface EssayGuideItem {
  label: string;
  formulaOrCore: string;
  exampleStep: string;
}

export interface EssayGuide {
  title: string;
  intro: string;
  items: EssayGuideItem[];
}

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  topic: string;
  prompt: string;
  arabic?: string;
  explanation: string;
  materialNote: string;
  bookRef: string;
}

export interface PGQuestion extends BaseQuestion {
  type: 'pg';
  options: string[];
  correctIndex: number;
}

export interface PGKQuestion extends BaseQuestion {
  type: 'pgk';
  options: string[];
  correctIndices: number[];
  selectCount: number;
}

export interface BSQuestion extends BaseQuestion {
  type: 'bs';
  correctAnswer: boolean;
}

export interface EssayQuestion extends BaseQuestion {
  type: 'essay';
  modelAnswer: string;
  keywords: string[];
}

export type Question = PGQuestion | PGKQuestion | BSQuestion | EssayQuestion;

export interface FlashcardDeck {
  id: string;
  subject?: SubjectId;
  code: string;
  title: string;
  subtitle: string;
  chapterLabel: string;
  bookSource: string;
  accentColor: 'emerald' | 'sky' | 'amber' | 'violet' | 'rose' | 'teal';
  essayGuide?: EssayGuide;
  materials: MaterialSection[];
  questions: Question[];
}

export interface AnswerRecord {
  questionId: string;
  isCorrect: boolean;
  selectedIndex?: number;
  selectedIndices?: number[];
  selectedBool?: boolean;
  essayText?: string;
  matchedKeywords?: string[];
}
