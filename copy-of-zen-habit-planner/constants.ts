
import { Habit } from './types';

export const INITIAL_HABITS: Habit[] = [
  { id: 'fajr', name: 'Fajr', category: 'religious' },
  { id: 'dhuhr', name: 'Dhuhr', category: 'religious' },
  { id: 'asr', name: 'Asr', category: 'religious' },
  { id: 'maghrib', name: 'Maghrib', category: 'religious' },
  { id: 'isha', name: 'Isha', category: 'religious' },
  { id: 'gym', name: 'Gym', category: 'fitness' },
  { id: 'english', name: 'English Practice', category: 'learning' },
];

export const CATEGORY_COLORS = {
  religious: 'text-indigo-600',
  fitness: 'text-emerald-600',
  learning: 'text-amber-600',
  other: 'text-slate-600',
};

export const MONTH_ABS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];
