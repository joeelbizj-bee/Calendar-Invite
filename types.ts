
export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Todo' | 'Doing' | 'Done';
  assignee: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  responded: boolean;
  response?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  startDate: Date;
  duration: number; // minutes
  color: string;
  agenda: string[];
  notifications: string[];
  recurrence?: string;
}
