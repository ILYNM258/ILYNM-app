
export enum AppView {
  SPLASH = 'SPLASH',
  MENU = 'MENU',
  EXAM_SIM = 'EXAM_SIM',
  SECTION_PRACTICE = 'SECTION_PRACTICE',
  READING_STUDY = 'READING_STUDY'
}

export type Category = 'LOGIC' | 'GENERAL' | 'SOCIO_EMOTIONAL' | 'READING';

export interface Question {
  id: string;
  category: Category;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  passageId?: string; // Para ligar a un texto si es de lectura
}

export interface ReadingPassage {
  id: string;
  title: string;
  text: string;
  questions: Question[];
}

export interface QuestionDB {
  reading_comprehension: ReadingPassage[];
  logical_reasoning: Question[];
  general_knowledge: Question[];
  socio_emotional: Question[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
