export enum Tense {
  PAST_SIMPLE = 'Past Simple',
  PAST_CONTINUOUS = 'Past Continuous'
}

export type QuestionType = 'choice' | 'text' | 'identify';

export interface Question {
  id: number;
  sentencePart1: string;
  sentencePart2: string;
  verb: string;
  options: string[];
  correctAnswer: string;
  correctTense: Tense;
  explanation: string;
  type: QuestionType;
}

export type AppState = 'intro' | 'quiz' | 'results';