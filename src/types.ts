/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskCategory = 'personal' | 'work' | 'study' | 'health' | 'finance';

export interface TaskAttachment {
  id: string;
  name: string;
  url: string; // Base64 or URL
  type: 'image' | 'pdf' | 'doc' | 'other';
  size?: number;
}

export interface Task {
  id: string;
  userId?: string;
  title: string;
  description: string;
  priority: TaskPriority;
  category: TaskCategory;
  completed: boolean;
  createdAt: string;
  dueDate?: string;
  reminder?: string;
  notes?: string;
  attachments?: TaskAttachment[];
  estimatedTime?: string;
  order?: number;
}

export type FilterStatus = 'all' | 'completed' | 'pending';
export type DateFilter = 'all' | 'today' | 'this_week' | 'overdue' | 'has_date';

export interface FilterOptions {
  status: FilterStatus;
  category: string; // 'all' or category name
  priority: string; // 'all' or priority
  dateFilter: DateFilter;
  searchQuery: string;
}

export interface UserProfile {
  uid?: string;
  name: string;
  email?: string;
  country: string;
  countryFlag: string;
  loggedInAt: string;
  avatarUrl?: string;
  role?: string;
  photoURL?: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

export interface PomodoroSession {
  id: string;
  taskId?: string;
  taskTitle?: string;
  durationMinutes: number;
  type: 'focus' | 'shortBreak' | 'longBreak';
  completedAt: string;
}

export type AppTab = 'dashboard' | 'calendar' | 'pomodoro' | 'analytics' | 'profile';
