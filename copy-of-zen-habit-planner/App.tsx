
import React, { useState, useEffect, useMemo } from 'react';
import { INITIAL_HABITS, CATEGORY_COLORS, MONTH_ABS } from './constants';
import { Habit, HabitState, MonthInfo } from './types';
import HabitTracker from './components/HabitTracker';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  CheckCircle2, 
  BarChart3, 
  Plus, 
  X 
} from 'lucide-react';

const App: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('zen-habits-list');
    return saved ? JSON.parse(saved) : INITIAL_HABITS;
  });

  const [habitState, setHabitState] = useState<HabitState>(() => {
    const saved = localStorage.getItem('zen-habit-tracker-state-v2');
    return saved ? JSON.parse(saved) : {};
  });

  const [showAddModal, setShowAddModal] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitCategory, setNewHabitCategory] = useState<Habit['category']>('other');

  const [displayDate, setDisplayDate] = useState(new Date());

  const monthInfo: MonthInfo = useMemo(() => {
    const year = displayDate.getFullYear();
    const month = displayDate.getMonth();
    return {
      name: displayDate.toLocaleString('default', { month: 'long' }),
      year,
      daysInMonth: new Date(year, month + 1, 0).getDate(),
    };
  }, [displayDate]);

  useEffect(() => {
    localStorage.setItem('zen-habit-tracker-state-v2', JSON.stringify(habitState));
  }, [habitState]);

  useEffect(() => {
    localStorage.setItem('zen-habits-list', JSON.stringify(habits));
  }, [habits]);

  const getHabitKey = (habitId: string, day: number, year: number, month: number) => {
    return `${year}/${month}/${habitId}/${day}`;
  };

  const getMonthPrefix = (year: number, month: number) => {
    return `${year}/${month}/`;
  };

  const toggleHabit = (habitId: string, day: number) => {
    const key = getHabitKey(habitId, day, monthInfo.year, displayDate.getMonth());
    setHabitState(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const addHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    
    const newHabit: Habit = {
      id: Date.now().toString(),
      name: newHabitName.trim(),
      category: newHabitCategory
    };
    
    setHabits(prev => [...prev, newHabit]);
    setNewHabitName('');
    setShowAddModal(false);
  };

  const removeHabit = (id: string) => {
    if (confirm('Are you sure you want to delete this habit? All progress for this habit will be hidden.')) {
      setHabits(prev => prev.filter(h => h.id !== id));
    }
  };

  const navigateMonth = (direction: number) => {
    setDisplayDate(prev => {
      const next = new Date(prev);
      next.setMonth(prev.getMonth() + direction);
      return next;
    });
  };

  const selectMonth = (monthIndex: number) => {
    setDisplayDate(prev => {
      const next = new Date(prev);
      next.setMonth(monthIndex);
      return next;
    });
  };

  const goToCurrentMonth = () => {
    setDisplayDate(new Date());
  };

  const monthPrefix = getMonthPrefix(monthInfo.year, displayDate.getMonth());

  const getCompletionPercentage = () => {
    if (habits.length === 0) return 0;
    const totalPotential = habits.length * monthInfo.daysInMonth;
    const completed = Object.keys(habitState).filter(key => 
      key.startsWith(monthPrefix) && habitState[key]
    ).length;
    return totalPotential > 0 ? Math.round((completed / totalPotential) * 100) : 0;
  };

  const getCategoryProgress = (category: string) => {
    const categoryHabits = habits.filter(h => h.category === category);
    if (categoryHabits.length === 0) return 0;
    
    const totalPotential = categoryHabits.length * monthInfo.daysInMonth;
    const completed = Object.keys(habitState).filter(key => {
      if (!key.startsWith(monthPrefix) || !habitState[key]) return false;
      const parts = key.split('/');
      const habitId = parts[2];
      return categoryHabits.some(h => h.id === habitId);
    }).length;

    return Math.round((completed / totalPotential) * 100);
  };

  return (
    <div className="min-h-screen bg-[#fdfdfd] text-slate-800 pb-20 relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none opacity-[0.015] bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
      <div className="h-2 bg-gradient-to-r from-indigo-50 via-slate-100 to-indigo-50"></div>

      <header className="relative max-w-7xl mx-auto px-4 pt-12 pb-8 md:pt-16 md:pb-12 mb-4">
        <div className="flex flex-col gap-8">
          <div className="flex-1">
            <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-slate-900 tracking-tight">
                {monthInfo.name} <span className="text-slate-200 font-light italic">{monthInfo.year}</span>
              </h1>
              
              <div className="flex items-center gap-2">
                 <button 
                  onClick={goToCurrentMonth}
                  className="px-6 py-2 bg-white border border-slate-200 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 hover:border-slate-400 transition-all shadow-sm"
                >
                  Current
                </button>
                <div className="flex items-center bg-white border border-slate-200 rounded-full p-1 shadow-sm">
                  <button 
                    onClick={() => navigateMonth(-1)}
                    className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400 hover:text-indigo-600"
                    aria-label="Previous Month"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => navigateMonth(1)}
                    className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400 hover:text-indigo-600"
                    aria-label="Next Month"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Month Strip Navigator */}
            <div className="flex items-center gap-1 overflow-x-auto pb-4 custom-scrollbar no-scrollbar scroll-smooth">
              {MONTH_ABS.map((m, idx) => {
                const isActive = displayDate.getMonth() === idx;
                return (
                  <button
                    key={m}
                    onClick={() => selectMonth(idx)}
                    className={`px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
                      isActive 
                        ? 'bg-slate-900 text-white shadow-md scale-105' 
                        : 'bg-transparent text-slate-400 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {m}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4 mt-6">
              <p className="text-slate-400 font-bold tracking-[0.2em] uppercase text-[10px] flex items-center gap-2">
                <CalendarIcon className="w-3 h-3" /> Monthly Checklist
              </p>
              <div className="h-px flex-1 bg-slate-100 hidden sm:block"></div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-full px-4 md:px-8 mx-auto">
        <div className="bg-white rounded-3xl shadow-[0_20px_50px_-15px_rgba(0,0,0,0.04)] border border-slate-100 overflow-hidden">
          <HabitTracker 
            habits={habits} 
            habitState={habitState} 
            toggleHabit={toggleHabit}
            removeHabit={removeHabit}
            monthInfo={monthInfo}
            displayDate={displayDate}
          />
          
          <div className="p-4 border-t border-slate-100 flex justify-center bg-slate-50/20">
            <button 
              onClick={() => setShowAddModal(true)}
              className="group flex items-center gap-2 px-6 py-2.5 rounded-full text-slate-400 hover:text-indigo-600 hover:bg-white hover:shadow-md transition-all duration-300"
            >
              <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
              <span className="text-xs font-bold uppercase tracking-widest">Add New Habit</span>
            </button>
          </div>
        </div>

        <section className="mt-16 bg-white rounded-3xl p-10 border border-slate-100 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-slate-900 rounded-lg shadow-lg">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Performance Summary</h2>
                  <p className="text-xs text-slate-400 font-medium tracking-wide">Visualize your consistency</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-slate-900 transition-all duration-1000 ease-out relative"
                    style={{ width: `${getCompletionPercentage()}%` }}
                  >
                    <div className="absolute inset-0 opacity-20 bg-[linear-gradient(45deg,rgba(255,255,255,0.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.2)_75%,transparent_75%,transparent)] bg-[length:20px_20px]"></div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-4xl font-serif font-bold text-slate-900 leading-none">{getCompletionPercentage()}%</span>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Total Completion</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 lg:min-w-[500px]">
              {(['religious', 'fitness', 'learning', 'other'] as const).map(cat => {
                const progress = getCategoryProgress(cat);
                const colorClass = CATEGORY_COLORS[cat] || 'text-slate-600';
                const bgClass = colorClass.replace('text-', 'bg-');
                
                return (
                  <div key={cat} className="flex flex-col group cursor-default">
                    <div className="flex justify-between items-end mb-3">
                      <p className={`text-[10px] font-bold uppercase tracking-widest ${colorClass} group-hover:translate-x-1 transition-transform`}>{cat}</p>
                      <span className="text-xs font-bold text-slate-400">{progress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-50 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${bgClass} transition-all duration-700 ease-out`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-serif font-bold">New Habit</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-900 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={addHabit} className="space-y-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Habit Name</label>
                <input 
                  autoFocus
                  type="text" 
                  value={newHabitName}
                  onChange={(e) => setNewHabitName(e.target.value)}
                  placeholder="e.g. Read for 30 mins"
                  className="w-full px-4 py-3 rounded-xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm font-medium"
                />
              </div>
              
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">Category</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['religious', 'fitness', 'learning', 'other'] as const).map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setNewHabitCategory(cat)}
                      className={`px-3 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all border ${
                        newHabitCategory === cat 
                        ? `${CATEGORY_COLORS[cat].replace('text-', 'bg-')} text-white border-transparent shadow-lg` 
                        : 'bg-slate-50 text-slate-400 border-slate-100 hover:bg-slate-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              
              <button 
                type="submit"
                className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-xl active:scale-[0.98]"
              >
                Create Habit
              </button>
            </form>
          </div>
        </div>
      )}

      <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white border border-slate-200 text-slate-800 px-8 py-3.5 rounded-full text-[11px] font-bold uppercase tracking-widest shadow-[0_10px_40px_rgba(0,0,0,0.1)] backdrop-blur hidden md:flex items-center gap-3">
        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
        One day at a time. Progress is rarely linear.
      </footer>
    </div>
  );
};

export default App;
