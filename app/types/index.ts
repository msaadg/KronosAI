export interface CalendarEvent {
  id: string;
  title: string;
  start: Date | string;
  end?: Date | string;
  description?: string;
  location?: string;
  source?: 'google' | 'outlook' | 'local';
  color?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  type?: 'text' | 'event-created' | 'image-processed';
  metadata?: {
    imageUrl?: string;
    fileName?: string;
    fileType?: string;
    extractedText?: string;
    events?: CalendarEvent[];
  };
}

export type CalendarViewType = 'day' | 'three-day' | 'week' | 'month';
