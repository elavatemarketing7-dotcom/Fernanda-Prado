
export interface Question {
  id: number;
  text: string;
  options: string[];
}

export type ViewState = 'intro' | 'quiz' | 'loading' | 'result' | 'site';
