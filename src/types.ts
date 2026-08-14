export interface ParticleInfo {
  name: string;
  symbol: string;
  massKg: string;
  massAmu: string;
  exactMassAmu: number;
  chargeCoulomb: string;
  relativeCharge: number;
  chargeSign: string;
  discoveredBy: string;
  discoveryYear: number;
  location: string;
  description: string;
}

export interface TextbookQuestion {
  id: number;
  page: number;
  title: string;
  originalText: string;
  type: 'multiple-choice' | 'experiment-analysis' | 'scale-calculation' | 'mass-calculation' | 'subatomic-calculation';
  options?: { label: string; text: string; isCorrect: boolean }[];
  steps: {
    title: string;
    content: string;
    formula?: string;
    note?: string;
  }[];
  finalAnswer: string;
  takeaway: string;
}

export interface ChemicalElement {
  z: number;
  symbol: string;
  name: string;
  vietnameseName: string;
  standardN: number;
  standardA: number;
  electronConfig: number[]; // e.g. [2, 8, 3] for Al
  atomicMassAmu: number;
  radiusPm: number;
  category: string;
  funFact: string;
}

export interface QuizQuestion {
  id: number;
  lessonId: 'bai1' | 'bai2' | 'bai3';
  lessonName: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'Nhận biết' | 'Thông hiểu' | 'Vận dụng';
}

export interface StudentProfile {
  name: string;
  className: string;
}

export interface QuizConfig {
  studentName: string;
  className: string;
  selectedLesson: 'all' | 'bai1' | 'bai2' | 'bai3';
  selectedDifficulty: 'all' | 'Nhận biết' | 'Thông hiểu' | 'Vận dụng';
  questionCount: number; // 5 to 30
}

export interface QuizResult {
  id?: string;
  studentName: string;
  className: string;
  lessonTitle: string;
  difficultyTitle: string;
  totalQuestions: number;
  correctAnswers: number;
  score10: number;
  timeSpentSeconds: number;
  completedAt: string;
  userAnswers: { [qId: number]: number };
  questions: QuizQuestion[];
  rank?: 'XUẤT SẮC' | 'TỐT' | 'KHÁ' | 'ĐẠT' | 'CHƯA ĐẠT';
}

export interface QuizHistoryItem extends QuizResult {
  id: string;
}

export interface Flashcard {
  id: number;
  category: string;
  front: string;
  back: string;
  hint?: string;
}
