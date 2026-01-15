
import React from 'react';
import { Habit, HabitState, MonthInfo } from '../types';
import { CATEGORY_COLORS } from '../constants';
import Checkbox from './Checkbox';
import { Trash2 } from 'lucide-react';

interface HabitTrackerProps {
  habits: Habit[];
  habitState: HabitState;
  toggleHabit: (habitId: string, day: number) => void;
  removeHabit: (id: string) => void;
  monthInfo: MonthInfo;
  displayDate: Date;
}

const HabitTracker: React.FC<HabitTrackerProps> = ({ 
  habits, 
  habitState, 
  toggleHabit, 
  removeHabit,
  monthInfo,
  displayDate
}) => {
  const days = Array.from({ length: monthInfo.daysInMonth }, (_, i) => i + 1);
  const now = new Date();
  const isCurrentMonth = now.getFullYear() === displayDate.getFullYear() && now.getMonth() === displayDate.getMonth();
  
  // New standardized key prefix
  const monthPrefix = `${monthInfo.year}/${displayDate.getMonth()}/`;

  if (habits.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-8 text-center bg-slate-50/10">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
          <Trash2 className="w-6 h-6 text-slate-200" />
        </div>
        <h3 className="text-xl font-serif font-bold text-slate-900 mb-2">No Habits Tracked Yet</h3>
        <p className="text-xs text-slate-400 max-w-[240px] leading-relaxed">
          Start your journey by adding a habit using the button below.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <div className="overflow-x-auto custom-scrollbar">
        <div className="min-w-max">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/30">
                <th className="sticky left-0 z-30 bg-white/90 backdrop-blur px-8 py-5 text-left border-r border-slate-100 min-w-[280px]">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Habit Directory</span>
                </th>
                
                {days.map(day => {
                  const isToday = isCurrentMonth && now.getDate() === day;
                  return (
                    <th 
                      key={day} 
                      className={`px-3 py-5 text-center min-w-[54px] border-r border-slate-50 last:border-r-0 ${isToday ? 'bg-indigo-50/40 relative' : ''}`}
                    >
                      {isToday && <div className="absolute top-0 left-0 right-0 h-1 bg-indigo-500"></div>}
                      <div className="flex flex-col items-center">
                        <span className={`text-[11px] font-black ${isToday ? 'text-indigo-600 scale-110' : 'text-slate-300'}`}>
                          {day.toString().padStart(2, '0')}
                        </span>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            
            <tbody>
              {habits.map((habit) => (
                <tr 
                  key={habit.id} 
                  className={`group border-b border-slate-50 hover:bg-slate-50/50 transition-colors last:border-b-0`}
                >
                  <td className="sticky left-0 z-20 bg-white group-hover:bg-slate-50 transition-colors px-8 py-4 border-r border-slate-100 shadow-[4px_0_10px_rgba(0,0,0,0.01)]">
                    <div className="flex items-center justify-between group/name">
                      <div className="flex flex-col justify-center">
                        <span className="text-sm font-bold text-slate-800 tracking-tight leading-tight group-hover:text-slate-900 transition-colors">
                          {habit.name}
                        </span>
                        {habit.category && (
                          <span className={`text-[8px] font-black uppercase tracking-widest mt-1 opacity-60 ${CATEGORY_COLORS[habit.category]}`}>
                            {habit.category}
                          </span>
                        )}
                      </div>
                      <button 
                        onClick={() => removeHabit(habit.id)}
                        className="p-1.5 opacity-0 group-hover:opacity-100 text-slate-200 hover:text-rose-400 transition-all rounded-md hover:bg-rose-50"
                        title="Delete Habit"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>

                  {days.map(day => {
                    // Unique slash-delimited key
                    const key = `${monthPrefix}${habit.id}/${day}`;
                    const isChecked = habitState[key] || false;
                    const isToday = isCurrentMonth && now.getDate() === day;
                    return (
                      <td 
                        key={day} 
                        className={`p-0 text-center border-r border-slate-50 last:border-r-0 transition-colors ${isToday ? 'bg-indigo-50/10' : ''}`}
                      >
                        <div className="w-full h-full flex items-center justify-center py-3 px-1">
                          <Checkbox 
                            checked={isChecked} 
                            onToggle={() => toggleHabit(habit.id, day)} 
                            category={habit.category}
                          />
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HabitTracker;
