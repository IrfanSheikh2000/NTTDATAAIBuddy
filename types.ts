
export type OnboardingStage = 'day1' | 'week1' | 'month1';

export interface MessageImage {
  data: string; // base64 string
  mimeType: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  nodesTriggered?: string[];
  image?: MessageImage;
}

export interface QuickReplyTile {
  id: string;
  label: string;
  stage: OnboardingStage;
  icon: string;
  prompt: string;
}

export interface AppState {
  stage: OnboardingStage;
  practice: string;
  userName: string;
  isSidebarOpen: boolean;
}
