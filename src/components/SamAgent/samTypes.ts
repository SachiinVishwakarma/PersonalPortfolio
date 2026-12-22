export interface Message {
  id: string;
  sender: 'user' | 'sam';
  text: string;
  timestamp: string;
  actions?: {
    label: string;
    actionType: 'scroll' | 'link' | 'download' | 'query';
    target: string;
  }[];
  sources?: string[];
}

export type SamStatus = 'idle' | 'waving' | 'thinking' | 'speaking';

export interface KnowledgeItem {
  id: string;
  category: 'about' | 'skills' | 'experience' | 'projects' | 'education' | 'contact' | 'availability';
  keywords: string[];
  title: string;
  content: string;
  detailedAnswers: string[];
  suggestedActions?: {
    label: string;
    actionType: 'scroll' | 'link' | 'download' | 'query';
    target: string;
  }[];
}

export interface QuickPrompt {
  label: string;
  query: string;
  icon?: string;
}
