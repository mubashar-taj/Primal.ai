import React, { useState, useEffect } from 'react';
import { Check, Flame, Swords, Shield, Crosshair, Zap, ChevronRight, RefreshCw, Loader2 } from 'lucide-react';

interface Habit {
  id: string;
  name: string;
  category: 'PHYSICAL' | 'MENTAL' | 'SPIRITUAL';
  description: string;
  completed: boolean;
  xp: number;
}

const HABIT_POOL_ODD: Omit<Habit, 'completed'>[] = [
  { id: 'h1', name: 'Cold Exposure', category: 'PHYSICAL', description: '3 mins sub-zero stress', xp: 50 },
  { id: 'h2', name: 'Deep Work Block', category: 'MENTAL', description: '90 mins no-distraction', xp: 100 },
  { id: 'h3', name: 'Protein Load', category: 'PHYSICAL', description: '50g bolus pre-noon', xp: 30 },
  { id: 'h4', name: 'Iron Temple', category: 'PHYSICAL', description: 'Heavy compound lifts', xp: 150 },
  { id: 'h5', name: 'Dopamine Fast', category: 'MENTAL', description: 'No scrolling before 1200', xp: 50 },
  { id: 'h6', name: 'Tactical Review', category: 'SPIRITUAL', description: 'Plan tomorrow tonight', xp: 80 },
];

const HABIT_POOL_EVEN: Omit<Habit, 'completed'>[] = [
  { id: 'h1', name: 'Sunlight Exposure', category: 'PHYSICAL', description: '15 mins direct morning sun', xp: 40 },
  { id: 'h2', name: 'Zone 2 Cardio', category: 'PHYSICAL', description: '45 mins nasal breathing', xp: 120 },
  { id: 'h3', name: 'Read (Non-Fiction)', category: 'MENTAL', description: '20 pages strategy/philosophy', xp: 60 },
  { id: 'h4', name: 'No Sugar', category: 'PHYSICAL', description: 'Zero glycemic spikes', xp: 80 },
  { id: 'h5', name: 'Meditation', category: 'SPIRITUAL', description: '10 mins emptiness', xp: 50 },
  { id: 'h6', name: 'Gratitude Log', category: 'SPIRITUAL', description: '3 mission wins', xp: 30 },
];

const Protocol: React.FC = () => {
  const [currentDay, setCurrentDay] = useState(1);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  // Initialize habits based on day
  useEffect(() => {
    const pool = currentDay % 2 === 0 ? HABIT_POOL_EVEN : HABIT_POOL_ODD;
    // We recreate the array to ensure state is fresh. 
    // We construct a unique ID combining day and habit ID to force React to re-render the list items completely.
    setHabits(pool.map(h => ({ 
        ...h, 
        id: `day${currentDay}-${h.id}`, 
        completed: false 
    })));
  }, [currentDay]);

  const toggleHabit = (id: string) => {
    setHabits(prev => prev.map(h => h.id === id ? { ...h, completed: !h.completed } : h));
  };

  const completeDay = () => {
    setIsTransitioning(true);
    // Add a small delay for visual feedback before switching
    setTimeout(() => {
        setCurrentDay(d => d + 1);
        setIsTransitioning(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 600);
  };

  const totalXP = habits.filter(h => h.completed).reduce((acc, curr) => acc + curr.xp, 0);
  const maxXP = habits.reduce((acc, curr) => acc + curr.xp, 0);
  const progress = maxXP > 0 ? (totalXP / maxXP) * 100 : 0;
  const isPerfectDay = progress === 100;

  const getCategoryIcon = (cat: string) => {
    switch(cat) {
      case 'PHYSICAL': return <Swords size={10} />;
      case 'MENTAL': return <Crosshair size={10} />;
      default: return <Shield size={10} />;
    }
  };
  
  return (
    <div className="space-y-6 pb-32 animate-fade-in max-w-2xl mx-auto">
      
      {/* Header Panel */}
      <div className="glass-panel p-6 rounded-sm border-l-4 border-l-primal-red flex justify-between items-center relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-primal-red/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-1">
             <div className={`w-2 h-2 rounded-full ${isPerfectDay ? 'bg-green-500 animate-pulse' : 'bg-primal-red animate-pulse'}`}></div>
             <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">Active Campaign</p>
          </div>
          <h2 className="text-2xl font-bold text-white uppercase tracking-tighter font-mono">
            Protocol: Day {currentDay}
          </h2>
        </div>
        <div className="text-right relative z-10">
          <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mb-1">Combat Efficiency</p>
          <div className="flex items-end justify-end gap-1">
             <span className={`text-4xl font-bold font-mono tracking-tighter ${isPerfectDay ? 'text-green-400 text-glow' : 'text-primal-red text-glow'}`}>
                {Math.round(progress)}
             </span>
             <span className="text-sm font-mono text-gray-600 mb-1">%</span>
          </div>
        </div>
      </div>

      {/* Progress Bar (Mechanical) */}
      <div className="relative h-2 w-full bg-[#111] rounded-sm overflow-hidden border border-[#222]">
          {/* Ticks */}
          <div className="absolute inset-0 flex justify-between px-1">
              {[...Array(20)].map((_, i) => <div key={i} className="w-[1px] h-full bg-[#222]"></div>)}
          </div>
          <div 
            className={`absolute top-0 left-0 bottom-0 transition-all duration-700 ease-out ${isPerfectDay ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-primal-red shadow-[0_0_10px_#ff2e2e]'}`}
            style={{ width: `${progress}%` }}
          />
      </div>

      {/* Habit List - Tactical Style */}
      <div className={`space-y-3 transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
        {habits.map((habit) => (
          <div 
            key={habit.id}
            onClick={() => toggleHabit(habit.id)}
            className={`relative p-0 transition-all duration-200 cursor-pointer group select-none ${
              habit.completed ? 'opacity-50' : 'opacity-100 hover:scale-[1.01]'
            }`}
          >
            <div className={`
                flex items-stretch border border-primal-light/30 rounded-sm overflow-hidden
                ${habit.completed ? 'bg-black border-dashed border-gray-800' : 'bg-primal-dark hover:border-primal-red/50'}
            `}>
                
                {/* Status Indicator / Checkbox */}
                <div className={`w-14 flex items-center justify-center border-r border-primal-light/20 transition-colors ${
                    habit.completed ? 'bg-primal-red/10' : 'bg-[#0a0a0a]'
                }`}>
                    <div className={`w-5 h-5 border border-gray-600 rounded-sm flex items-center justify-center transition-all ${
                        habit.completed ? 'bg-primal-red border-primal-red shadow-[0_0_8px_rgba(255,46,46,0.6)]' : ''
                    }`}>
                        {habit.completed && <Check size={14} className="text-white" strokeWidth={4} />}
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-4 flex justify-between items-center">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-[9px] font-bold text-gray-500 font-mono border border-gray-800 px-1.5 py-0.5 rounded-sm uppercase tracking-wider flex items-center gap-1">
                                {getCategoryIcon(habit.category)} {habit.category}
                            </span>
                        </div>
                        <h3 className={`font-bold uppercase text-sm font-mono tracking-wide ${habit.completed ? 'text-gray-600 line-through decoration-primal-red decoration-2' : 'text-white'}`}>
                            {habit.name}
                        </h3>
                         <p className="text-[10px] text-gray-500 font-mono mt-0.5">{habit.description}</p>
                    </div>
                    
                    <div className="flex flex-col items-end">
                         <div className={`text-[10px] font-mono flex items-center gap-1 ${habit.completed ? 'text-gray-700' : 'text-primal-red'}`}>
                            <Zap size={10} fill="currentColor" />
                            +{habit.xp} XP
                         </div>
                    </div>
                </div>
            </div>
            
            {/* Active Decorator */}
            {!habit.completed && (
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-primal-red opacity-0 group-hover:opacity-100 transition-opacity"></div>
            )}
          </div>
        ))}
      </div>

      {/* Progression Button */}
      <button 
        onClick={completeDay}
        disabled={!isPerfectDay || isTransitioning}
        className={`w-full py-4 mt-8 font-bold font-mono uppercase tracking-[0.2em] rounded-sm transition-all flex items-center justify-center gap-2 ${
            isPerfectDay 
            ? 'bg-white text-black hover:bg-gray-200 shadow-[0_0_20px_rgba(255,255,255,0.3)]' 
            : 'bg-[#111] text-gray-600 border border-gray-800 cursor-not-allowed'
        }`}
      >
        {isTransitioning ? (
             <span className="flex items-center gap-2"><Loader2 size={16} className="animate-spin" /> PROCESSING LOGS...</span>
        ) : isPerfectDay ? (
            <>Advance to Day {currentDay + 1} <ChevronRight size={16} /></>
        ) : (
            <span className="flex items-center gap-2"><RefreshCw size={12} /> Protocols Incomplete</span>
        )}
      </button>

    </div>
  );
};

export default Protocol;