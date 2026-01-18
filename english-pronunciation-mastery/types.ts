
export type PronunciationType = '/s/' | '/iz/' | '/z/';

export interface MCQQuestion {
  id: number;
  options: string[];
  correctIndex: number;
  note?: string;
}

export interface VocabItem {
  id: number;
  word: string;
  category: PronunciationType;
}

export enum AppSection {
  INTRO = 'INTRO',
  RULES = 'RULES',
  MCQ = 'MCQ',
  CLASSIFICATION = 'CLASSIFICATION',
  RESULTS = 'RESULTS'
}
