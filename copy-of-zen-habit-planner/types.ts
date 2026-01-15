
export interface Habit {
  id: string;
  name: string;
  category?: 'religious' | 'fitness' | 'learning' | 'other';
}

export interface HabitState {
  [key: string]: boolean; // Format: "habitId-dayIndex" (e.g., "gym-15")
}

export interface MonthInfo {
  name: string;
  year: number;
  daysInMonth: number;
}
