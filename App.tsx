import React, { useState } from 'react';
import { ViewState, UserProfile, AnalysisResult } from './types';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import Protocol from './components/Protocol';
import DietPlan from './components/DietPlan';
import PrimalCoach from './components/PrimalCoach';
import MealPlanner from './components/MealPlanner';
import Recruitment from './components/Recruitment';
import UserProfileView from './components/UserProfileView';
import PrimalLogo from './components/PrimalLogo';
import { analyzeProfile } from './services/geminiService';
import { LayoutDashboard, CheckSquare, MessageSquare, ChefHat, Users, Utensils, User } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.ONBOARDING);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleOnboardingComplete = async (profile: UserProfile) => {
    setIsAnalyzing(true);
    setUserProfile(profile);
    
    // Call Gemini API to analyze
    const result = await analyzeProfile(profile);
    setAnalysis(result);
    
    setIsAnalyzing(false);
    setView(ViewState.DASHBOARD);
  };

  const handleProfileUpdate = async (updatedProfile: UserProfile) => {
    setIsAnalyzing(true);
    setUserProfile(updatedProfile);
    
    // Re-run Gemini analysis with new data to ensure biomarkers match new stats
    const result = await analyzeProfile(updatedProfile);
    setAnalysis(result);
    
    setIsAnalyzing(false);
  };

  const NavButton = ({ target, icon: Icon, label }: { target: ViewState, icon: any, label: string }) => {
    const isActive = view === target;
    return (
        <button 
        onClick={() => setView(target)}
        className={`relative flex flex-col items-center justify-center gap-1 p-3 w-full transition-all duration-300 group overflow-hidden ${
            isActive ? 'text-primal-red' : 'text-gray-500 hover:text-gray-300'
        }`}
        >
            {/* Active Background Glow */}
            {isActive && <div className="absolute inset-0 bg-gradient-to-t from-primal-red/10 to-transparent"></div>}
            
            {/* Top Indicator Line */}
            {isActive && <div className="absolute top-0 left-0 right-0 h-[2px] bg-primal-red shadow-[0_0_10px_#ff2e2e]"></div>}

            <Icon size={18} strokeWidth={isActive ? 2.5 : 2} className={`relative z-10 transition-transform duration-300 ${isActive ? 'scale-110 drop-shadow-[0_0_8px_rgba(255,46,46,0.6)]' : 'group-hover:scale-110'}`} />
            
            <span className={`text-[8px] font-bold uppercase tracking-widest font-mono relative z-10 ${isActive ? 'text-white' : 'opacity-0 group-hover:opacity-100 transition-opacity'}`}>
                {label}
            </span>
        </button>
    );
  };

  return (
    <div className="min-h-screen text-white font-sans selection:bg-primal-red selection:text-white overflow-x-hidden bg-[#050505]">
      
      {/* Top Bar - Floating Glass */}
      <header className="fixed top-0 w-full z-50 h-16 flex items-center justify-between px-6 bg-primal-black/80 backdrop-blur-md border-b border-primal-light/20">
        
        {/* Left: Primal Logo */}
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => userProfile && setView(ViewState.DASHBOARD)}>
          <PrimalLogo size={32} className="text-primal-red drop-shadow-[0_0_8px_rgba(255,46,46,0.5)] transition-transform duration-500 group-hover:scale-110" />
          <h1 className="font-bold text-xl tracking-tighter font-mono group-hover:tracking-widest transition-all duration-500">
            PRIMAL<span className="text-primal-red">.AI</span>
          </h1>
        </div>

        {/* Right: User Profile Widget */}
        {userProfile ? (
            <button 
                onClick={() => setView(ViewState.PROFILE)}
                className="flex items-center gap-3 hover:bg-white/5 p-1 pr-3 pl-2 rounded-sm transition-colors group"
            >
                <div className="text-right hidden md:block">
                    <p className="text-[9px] text-gray-500 font-mono uppercase tracking-widest">Operative</p>
                    <p className="text-xs font-bold text-white font-mono uppercase group-hover:text-primal-red transition-colors">{userProfile.name}</p>
                </div>
                <div className="relative">
                    <div className="w-8 h-8 bg-[#111] border border-gray-800 rounded-sm flex items-center justify-center text-gray-500 group-hover:border-primal-red group-hover:text-primal-red transition-all shadow-lg overflow-hidden">
                        <User size={16} />
                    </div>
                    {/* Status Dot */}
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full border border-black shadow-[0_0_4px_#22c55e]"></div>
                </div>
            </button>
        ) : (
            <div className="flex items-center gap-2 opacity-50">
                <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                <span className="text-[10px] font-mono text-gray-500 tracking-widest">OFFLINE</span>
            </div>
        )}
      </header>

      {/* Global Loading Overlay for Re-Analysis */}
      {isAnalyzing && view !== ViewState.ONBOARDING && (
          <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center animate-fade-in">
              <PrimalLogo size={64} animated className="text-primal-red mb-4" />
              <p className="text-primal-red font-mono text-xs animate-pulse tracking-widest">UPDATING BIOLOGICAL PROFILE...</p>
          </div>
      )}

      {/* Main Content Area */}
      <main className="pt-24 px-4 max-w-5xl mx-auto min-h-screen pb-32">
        {view === ViewState.ONBOARDING && (
          <Onboarding onComplete={handleOnboardingComplete} isAnalyzing={isAnalyzing} />
        )}

        {view !== ViewState.ONBOARDING && (
          <>
            {view === ViewState.DASHBOARD && analysis && userProfile && (
              <Dashboard analysis={analysis} profile={userProfile} />
            )}
            {view === ViewState.PROTOCOL && <Protocol />}
            {view === ViewState.DIET && analysis && userProfile && <DietPlan analysis={analysis} profile={userProfile} />}
            {view === ViewState.COACH && <PrimalCoach profile={userProfile} analysis={analysis} />}
            {view === ViewState.RECRUITMENT && <Recruitment />}
            {view === ViewState.MEAL_PLANNER && analysis && userProfile && <MealPlanner profile={userProfile} analysis={analysis} />}
            {view === ViewState.PROFILE && analysis && userProfile && (
              <UserProfileView 
                profile={userProfile} 
                analysis={analysis} 
                onBack={() => setView(ViewState.DASHBOARD)}
                onUpdateProfile={handleProfileUpdate}
              />
            )}
          </>
        )}
      </main>

      {/* Bottom Navigation - Glass Dock */}
      {view !== ViewState.ONBOARDING && view !== ViewState.PROFILE && (
        <div className="fixed bottom-6 left-0 right-0 flex justify-center z-50 px-4">
            <nav className="w-full max-w-2xl bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/10 rounded-lg shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex justify-between overflow-hidden">
                <NavButton target={ViewState.DASHBOARD} icon={LayoutDashboard} label="CMD" />
                <NavButton target={ViewState.PROTOCOL} icon={CheckSquare} label="OPs" />
                <NavButton target={ViewState.DIET} icon={Utensils} label="Fuel" />
                <NavButton target={ViewState.COACH} icon={MessageSquare} label="AI" />
                <NavButton target={ViewState.RECRUITMENT} icon={Users} label="SQUAD" />
                <NavButton target={ViewState.MEAL_PLANNER} icon={ChefHat} label="Rations" />
            </nav>
        </div>
      )}
    </div>
  );
};

export default App;