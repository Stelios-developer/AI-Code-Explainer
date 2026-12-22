// Shared types used by the UI and the API route.

export type Language =
  | 'javascript'
  | 'typescript'
  | 'python'
  | 'java'
  | 'c'
  | 'cpp'
  | 'sql'
  | 'html'
  | 'css'
  | 'jsx';

export type ActionType =
  | 'explain'
  | 'bugs'
  | 'improve'
  | 'refactor'
  | 'comments'
  | 'docs'
  | 'beginner';

export interface AnalyzeRequest {
  code: string;
  language: Language;
  action: ActionType;
}

export interface AnalyzeResponse {
  result?: string;
  error?: string;
}

export interface HistoryItem {
  id: string;
  language: Language;
  action: ActionType;
  code: string;
  result: string;
  timestamp: number;
}
