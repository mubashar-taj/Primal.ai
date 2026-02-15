import React, { useState } from 'react';
import { UserProfile, AnalysisResult, DailyMealPlan } from '../types';
import { generateTacticalMealPlan } from '../services/geminiService';
import { ChefHat, DollarSign, Heart, ShoppingBag, Clock, Activity, Loader2, ArrowRight, Save } from 'lucide-react';

interface MealPlannerProps {
  profile: UserProfile;
  analysis: AnalysisResult;
}

const MealPlanner: React.FC<MealPlannerProps> = ({ profile, analysis }) => {
  const [budget, setBudget] = useState('Standard ($$)');
  const [preferences, setPreferences] = useState('');
  const [loading, setLoading] = useState(false);
  const [mealPlan, setMealPlan] = useState<DailyMealPlan | null>(null);

  const handleGenerate = async () => {
    if (loading) return;
    setLoading(true);
    try {
        const plan = await generateTacticalMealPlan(profile, analysis, budget, preferences);
        setMealPlan(plan);
    } catch (e) {
        console.error(e);
    } finally {
        setLoading(false);
    }
  };

  const MealCard = ({ title, meal, color }: { title: string, meal: any, color: string }) => (
    <div className="bg-[#111] border border-gray-800 rounded-sm overflow-hidden group hover:border-gray-600 transition-colors">
        <div className={`px-4 py-2 bg-gradient-to-r ${color} flex justify-between items-center`}>
            <span className="font-bold font-mono uppercase text-xs text-black tracking-widest">{title}</span>
            <span className="font-mono text-[10px] text-black font-bold">{meal.macros.kcal} KCAL</span>
        </div>
        <div className="p-4 space-y-3">
            <h4 className="text-white font-bold font-mono text-sm uppercase group-hover:text-primal-red transition-colors">{meal.name}</h4>
            
            <div className="flex gap-2 text-[9px] font-mono text-gray-500 uppercase border-b border-gray-800 pb-2">
                <span className="flex items-center gap-1"><Clock size={10} /> {meal.prepTime}</span>
                <span className="flex items-center gap-1"><Activity size={10} /> P:{meal.macros.p}g F:{meal.macros.f}g C:{meal.macros.c}g</span>
            </div>

            <div className="space-y-1">
                <p className="text-[9px] font-bold text-gray-500 uppercase tracking-wider">Deploy Ingredients:</p>
                <ul className="text-xs text-gray-300 font-mono list-disc pl-4 space-y-1">
                    {meal.ingredients.map((ing: string, i: number) => (
                        <li key={i}>{ing}</li>
                    ))}
                </ul>
            </div>
            
            <div className="bg-[#0a0a0a] p-2 rounded-sm border border-gray-800">
                <p className="text-[10px] text-gray-400 font-mono italic">"{meal.instructions}"</p>
            </div>
        </div>
    </div>
  );

  return (
    <div className="pb-32 animate-fade-in space-y-6">
      
      {/* Header */}
      <div className="border-b border-primal-light/30 pb-4 relative">
        <div className="absolute bottom-0 left-0 w-1/3 h-[1px] bg-gradient-to-r from-primal-red to-transparent"></div>
        <div className="flex items-center gap-2 mb-1">
             <ChefHat size={14} className="text-primal-red" />
             <p className="text-[10px] text-primal-red font-mono uppercase tracking-[0.2em]">Supply Logistics</p>
        </div>
        <h2 className="text-3xl font-bold font-mono text-white tracking-tighter uppercase">Meal Architect</h2>
      </div>

      {/* Input Module */}
      <div className="glass-panel p-6 rounded-sm border border-primal-light/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
              <ShoppingBag size={120} />
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                  <div>
                      <label className="text-[10px] font-bold text-gray-500 uppercase font-mono tracking-widest flex items-center gap-2 mb-2">
                          <DollarSign size={12} className="text-primal-red" /> Operational Budget
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                          {['Survival ($)', 'Standard ($$)', 'Premium ($$$)'].map((opt) => (
                              <button
                                key={opt}
                                onClick={() => setBudget(opt)}
                                className={`p-3 text-[10px] font-bold border rounded-sm uppercase tracking-wider transition-all font-mono ${
                                    budget === opt 
                                    ? 'bg-primal-red text-black border-primal-red' 
                                    : 'bg-black border-gray-800 text-gray-500 hover:border-gray-600'
                                }`}
                              >
                                  {opt}
                              </button>
                          ))}
                      </div>
                  </div>

                  <div>
                      <label className="text-[10px] font-bold text-gray-500 uppercase font-mono tracking-widest flex items-center gap-2 mb-2">
                          <Heart size={12} className="text-primal-red" /> Taste Profile & Allergies
                      </label>
                      <textarea 
                        value={preferences}
                        onChange={(e) => setPreferences(e.target.value)}
                        placeholder="E.g. Love steak, hate broccoli. No dairy. Prefer spicy."
                        className="w-full bg-black border border-gray-800 p-3 rounded-sm text-sm text-white font-mono placeholder:text-gray-700 focus:border-primal-red focus:outline-none h-24 resize-none"
                      />
                  </div>
              </div>

              <div className="flex flex-col justify-end">
                  <div className="bg-[#0a0a0a] border border-gray-800 p-4 rounded-sm mb-4">
                      <p className="text-[10px] text-gray-500 uppercase font-mono mb-2">Target Parameters</p>
                      <div className="flex justify-between text-sm font-mono text-white font-bold border-b border-gray-800 pb-1 mb-1">
                          <span>Calories</span>
                          <span>{analysis.dietPlan.calories}</span>
                      </div>
                      <div className="flex justify-between text-sm font-mono text-white font-bold">
                          <span>Protein</span>
                          <span>{analysis.dietPlan.proteinGrams}g</span>
                      </div>
                  </div>

                  <button 
                    onClick={handleGenerate}
                    disabled={loading}
                    className="w-full bg-white text-black py-4 font-bold font-mono uppercase tracking-[0.2em] hover:bg-gray-200 transition-all rounded-sm flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                      {loading ? <Loader2 className="animate-spin" /> : <><ArrowRight size={16} /> Generate Rations</>}
                  </button>
              </div>
          </div>
      </div>

      {/* Results Display */}
      {mealPlan && (
        <div className="animate-fade-in space-y-6">
            
            {/* Summary Stat Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-primal-dark border border-gray-800 p-3 rounded-sm text-center">
                    <p className="text-[9px] text-gray-500 uppercase font-mono">Daily Cost</p>
                    <p className="text-lg font-bold text-white font-mono">{mealPlan.estimatedCost}</p>
                </div>
                <div className="bg-primal-dark border border-gray-800 p-3 rounded-sm text-center">
                     <p className="text-[9px] text-gray-500 uppercase font-mono">Total Protein</p>
                     <p className="text-lg font-bold text-primal-red font-mono">{mealPlan.totalMacros.p}g</p>
                </div>
                <div className="bg-primal-dark border border-gray-800 p-3 rounded-sm text-center">
                     <p className="text-[9px] text-gray-500 uppercase font-mono">Total Cals</p>
                     <p className="text-lg font-bold text-white font-mono">{mealPlan.totalMacros.kcal}</p>
                </div>
                <div className="bg-primal-dark border border-gray-800 p-3 rounded-sm text-center flex items-center justify-center">
                     <button className="text-[10px] font-bold text-black bg-primal-red px-4 py-2 rounded-sm uppercase font-mono hover:bg-white transition-colors flex items-center gap-2">
                        <Save size={12} /> Save Plan
                     </button>
                </div>
            </div>

            {/* Meal Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <MealCard title="0700 // Breakfast" meal={mealPlan.breakfast} color="from-yellow-600/50 to-transparent" />
                <MealCard title="1300 // Lunch" meal={mealPlan.lunch} color="from-green-600/50 to-transparent" />
                <MealCard title="1900 // Dinner" meal={mealPlan.dinner} color="from-blue-600/50 to-transparent" />
                <MealCard title="2100 // Refuel" meal={mealPlan.snack} color="from-purple-600/50 to-transparent" />
            </div>

            {/* Shopping List */}
            <div className="bg-white text-black p-6 rounded-sm relative shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                <div className="border-b-2 border-black pb-4 mb-4 flex justify-between items-end">
                    <div>
                        <h3 className="font-black text-2xl uppercase tracking-tighter">Shopping List</h3>
                        <p className="font-mono text-xs text-gray-600 uppercase">One Day Supply // {budget}</p>
                    </div>
                    <ShoppingBag size={24} />
                </div>
                <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                    {mealPlan.shoppingList.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 font-mono text-sm border-b border-gray-200 pb-1">
                            <div className="w-3 h-3 border border-black rounded-sm"></div>
                            {item}
                        </div>
                    ))}
                </div>
                <div className="mt-6 pt-4 border-t-2 border-black flex justify-between items-center font-mono text-xs uppercase">
                    <span>Generated by PRIMAL.AI</span>
                    <span className="font-bold">Est: {mealPlan.estimatedCost}</span>
                </div>
            </div>

        </div>
      )}

    </div>
  );
};

export default MealPlanner;
