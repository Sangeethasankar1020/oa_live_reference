export interface User {
  id: string;
  name: string;
  email: string;
  subscription: 'basic' | 'premium' | 'enterprise';
  avatar?: string;
}

export interface VideoSession {
  id: string;
  title: string;
  description: string;
  duration: number;
  thumbnail: string;
  videoUrl: string;
  accessToken: string;
  expiresAt: number;
  requiredSubscription: 'basic' | 'premium' | 'enterprise';
  watchedTime: number;
  completed: boolean;
}

export interface SecurityEvent {
  type: 'screen_recording' | 'dev_tools' | 'right_click' | 'tab_switch' | 'copy_attempt' | 'screenshot_attempt' | 'media_recorder';
  timestamp: number;
  details: string;
}

export interface ViewingSession {
  sessionId: string;
  videoId: string;
  userId: string;
  startTime: number;
  lastActivity: number;
  watchedDuration: number;
  securityEvents: SecurityEvent[];
}