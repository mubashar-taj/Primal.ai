import React from 'react';
import { AnalysisResult, UserProfile } from '../types';
import { Utensils, Zap, Flame, Ban, CheckCircle, PieChart, Info, Droplet } from 'lucide-react';
import { ResponsiveContainer, PieChart as RePie, Pie, Cell, Tooltip } from 'recharts';

interface DietPlanProps {
  analysis: AnalysisResult;
  profile: UserProfile;
}

const DietPlan: React.FC<DietPlanProps> = ({ analysis, profile }) => {
  const { dietPlan } = analysis;
  
  const data = [
    { name: 'Protein', value: dietPlan.proteinGrams * 4, color: '#ef4444' }, // Red
    { name: 'Fats', value: dietPlan.fatGrams * 9, color: '#facc15' },   // Yellow
    { name: 'Carbs', value: dietPlan.carbGrams * 4, color: '#22c55e' }, // Green
  ];

  const totalCalsFromMacros = (dietPlan.proteinGrams * 4) + (dietPlan.fatGrams * 9) + (dietPlan.carbGrams * 4);
  const proteinPct = Math.round(((dietPlan.proteinGrams * 4) / totalCalsFromMacros) * 100);
  const fatPct = Math.round(((dietPlan.fatGrams * 9) / totalCalsFromMacros) * 100);
  const carbPct = Math.round(((dietPlan.carbGrams * 4) / totalCalsFromMacros) * 100);

  return (
    <div className="pb-32 animate-fade-in space-y-6">
      
      {/* Header */}
      <div className="border-b border-primal-light/30 pb-4 relative">
        <div className="absolute bottom-0 left-0 w-1/3 h-[1px] bg-gradient-to-r from-primal-red to-transparent"></div>
        <div className="flex items-center gap-2 mb-1">
             <Utensils size={14} className="text-primal-red" />
             <p className="text-[10px] text-primal-red font-mono uppercase tracking-[0.2em]">Metabolic Protocol</p>
        </div>
        <h2 className="text-3xl font-bold font-mono text-white tracking-tighter uppercase">Tactical Nutrition</h2>
      </div>

      {/* Main Protocol Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left: Macros & Protocol Name */}
        <div className="glass-panel p-6 rounded-sm relative overflow-hidden flex flex-col justify-between">
           <div className="absolute top-0 right-0 p-4 opacity-10 text-white">
              <Zap size={80} strokeWidth={1} />
           </div>
           
           <div>
               <div className="flex items-center gap-2 mb-2">
                 <span className="bg-primal-red text-black text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wide">
                    Assigned
                 </span>
                 <h3 className="text-xl font-bold text-white uppercase font-mono tracking-tight">{dietPlan.protocolName}</h3>
               </div>
               <p className="text-xs text-gray-400 font-mono leading-relaxed mb-6 border-l-2 border-primal-light pl-3">
                 {dietPlan.rationale}
               </p>
           </div>

           {/* Macro Grid */}
           <div className="grid grid-cols-3 gap-2 mt-auto">
               <div className="bg-[#111] border border-red-900/30 p-3 rounded-sm text-center">
                  <p className="text-[9px] text-red-500 uppercase font-mono">Protein</p>
                  <p className="text-xl font-bold text-white font-mono">{dietPlan.proteinGrams}g</p>
                  <p className="text-[9px] text-gray-600">{proteinPct}%</p>
               </div>
               <div className="bg-[#111] border border-yellow-900/30 p-3 rounded-sm text-center">
                  <p className="text-[9px] text-yellow-500 uppercase font-mono">Fats</p>
                  <p className="text-xl font-bold text-white font-mono">{dietPlan.fatGrams}g</p>
                  <p className="text-[9px] text-gray-600">{fatPct}%</p>
               </div>
               <div className="bg-[#111] border border-green-900/30 p-3 rounded-sm text-center">
                  <p className="text-[9px] text-green-500 uppercase font-mono">Carbs</p>
                  <p className="text-xl font-bold text-white font-mono">{dietPlan.carbGrams}g</p>
                  <p className="text-[9px] text-gray-600">{carbPct}%</p>
               </div>
           </div>
        </div>

        {/* Right: Calorie Target & Chart */}
        <div className="glass-panel p-6 rounded-sm flex flex-col items-center justify-center relative">
            <div className="absolute top-3 left-3 flex items-center gap-2">
                <Flame size={14} className="text-primal-red" />
                <span className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">Energy Target</span>
            </div>
            
            <div className="h-[180px] w-full relative z-10">
                 <ResponsiveContainer width="100%" height="100%">
                    <RePie data={data} innerRadius={60} outerRadius={80} paddingAngle={5}>
                        {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                        ))}
                    </RePie>
                 </ResponsiveContainer>
                 {/* Center Label */}
                 <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                     <span className="text-3xl font-bold font-mono text-white tracking-tighter">{dietPlan.calories}</span>
                     <span className="text-[10px] text-gray-500 font-mono uppercase">KCAL / DAY</span>
                 </div>
            </div>
        </div>
      </div>

      {/* Fuel Sources */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         {/* Approved */}
         <div className="space-y-3">
             <div className="flex items-center gap-2 border-b border-green-900/30 pb-2">
                 <CheckCircle size={16} className="text-green-500" />
                 <h3 className="text-sm font-bold text-white uppercase font-mono tracking-widest">Priority Fuel</h3>
             </div>
             {dietPlan.superfoods.map((food, i) => (
                 <div key={i} className="bg-[#0a0a0a] border border-green-900/20 p-3 rounded-sm flex justify-between items-center group hover:border-green-500/30 transition-colors">
                     <span className="text-sm text-gray-300 font-mono uppercase group-hover:text-white">{food}</span>
                     <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_5px_#22c55e]"></div>
                 </div>
             ))}
             <div className="bg-[#0a0a0a] border border-gray-800 p-3 rounded-sm flex items-center gap-3">
                 <Droplet size={14} className="text-blue-500" />
                 <span className="text-xs text-gray-400 font-mono uppercase">Hydration: 4L Water + Electrolytes</span>
             </div>
         </div>

         {/* Forbidden */}
         <div className="space-y-3">
             <div className="flex items-center gap-2 border-b border-red-900/30 pb-2">
                 <Ban size={16} className="text-primal-red" />
                 <h3 className="text-sm font-bold text-white uppercase font-mono tracking-widest">Contraband</h3>
             </div>
             {dietPlan.forbidden.map((food, i) => (
                 <div key={i} className="bg-[#0a0a0a] border border-red-900/20 p-3 rounded-sm flex justify-between items-center group hover:border-primal-red/30 transition-colors">
                     <span className="text-sm text-gray-400 font-mono uppercase decoration-gray-600 line-through group-hover:text-gray-300">{food}</span>
                     <div className="w-1.5 h-1.5 bg-primal-red rounded-full"></div>
                 </div>
             ))}
         </div>
      </div>

      {/* Sample Meal */}
      <div className="bg-[#111] border border-primal-light/30 rounded-sm p-6 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 text-gray-800 opacity-20 transform rotate-12">
               <Utensils size={150} />
          </div>
          <h3 className="text-[10px] font-bold text-primal-red uppercase font-mono tracking-[0.2em] mb-2 flex items-center gap-2">
             <Info size={12} /> Combat Ration Example
          </h3>
          <p className="text-lg text-white font-mono leading-relaxed relative z-10 border-l-4 border-primal-red pl-4 py-1">
             "{dietPlan.sampleMeal}"
          </p>
      </div>

    </div>
  );
};

export default DietPlan;