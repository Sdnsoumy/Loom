export type TaskCategory = 'routine' | 'focus' | 'self-care';

export interface Task {
  id: string;
  title: string;
  category: TaskCategory;
  completed: boolean;
  createdAt: string;
}
