import React from 'react';
import { UserProfile, AnalysisResult } from '../types';
import { User, Shield, Scale, Activity, Fingerprint, LogOut, ChevronLeft } from 'lucide-react';
import PrimalLogo from './PrimalLogo';

interface UserProfileViewProps {
  profile: UserProfile;
  analysis: AnalysisResult;
  onBack: () => void;
}

const UserProfileView: React.FC<UserProfileViewProps> = ({ profile, analysis, onBack }) => {
  
  const StatRow = ({ label, value, icon: Icon }: { label: string, value: string | number, icon: any }) => (
    <div className="flex items-center justify-between p-4 border-b border-gray-800 last:border-0 hover:bg-white/5 transition-colors">
        <div className="flex items-center gap-3 text-gray-400">
            <Icon size={16} />
            <span className="text-xs font-mono uppercase tracking-widest">{label}</span>
        </div>
        <span className="text-white font-mono font-bold text-sm">{value}</span>
    </div>
  );

  const handleLogout = () => {
      // Simple reload to clear state for this demo
      window.location.reload();
  };

  return (
    <div className="pb-32 animate-fade-in max-w-2xl mx-auto space-y-6">
      
      {/* Navigation */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-4 group"
      >
        <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-xs font-mono uppercase tracking-widest">Return to Command</span>
      </button>

      {/* Identity Card */}
      <div className="glass-panel p-8 rounded-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primal-red/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 group-hover:bg-primal-red/10 transition-colors"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="relative">
                  <div className="w-24 h-24 bg-[#111] border-2 border-primal-red rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,46,46,0.3)]">
                      <PrimalLogo size={48} className="text-primal-red" />
                  </div>
                  <div className="absolute bottom-0 right-0 bg-black border border-gray-700 px-2 py-0.5 rounded-sm text-[9px] font-bold text-white uppercase tracking-widest">
                      Lvl 1
                  </div>
              </div>

              <div className="text-center md:text-left space-y-2">
                  <div className="flex items-center justify-center md:justify-start gap-2">
                      <h2 className="text-3xl font-black text-white uppercase tracking-tighter font-mono">{profile.name}</h2>
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_5px_#22c55e]"></div>
                  </div>
                  <p className="text-primal-red font-mono text-sm uppercase tracking-[0.2em]">{profile.archetype}</p>
                  <p className="text-gray-500 text-xs font-mono">OPERATIVE STATUS: ACTIVE</p>
              </div>
          </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Physical Stats */}
          <div className="glass-panel rounded-sm overflow-hidden">
              <div className="bg-[#111] p-3 border-b border-gray-800 flex items-center gap-2">
                  <Scale size={14} className="text-primal-red" />
                  <h3 className="text-[10px] font-bold text-gray-500 uppercase font-mono tracking-widest">Biometrics</h3>
              </div>
              <div>
                  <StatRow label="Sex" value={profile.gender} icon={User} />
                  <StatRow label="Age" value={`${profile.age} YRS`} icon={Activity} />
                  <StatRow label="Height" value={`${profile.height} CM`} icon={Scale} />
                  <StatRow label="Weight" value={`${profile.weight} KG`} icon={Scale} />
                  <StatRow label="Body Fat" value={profile.bodyFat} icon={Activity} />
              </div>
          </div>

          {/* System Stats */}
           <div className="glass-panel rounded-sm overflow-hidden">
              <div className="bg-[#111] p-3 border-b border-gray-800 flex items-center gap-2">
                  <Shield size={14} className="text-primal-red" />
                  <h3 className="text-[10px] font-bold text-gray-500 uppercase font-mono tracking-widest">System Status</h3>
              </div>
              <div>
                  <StatRow label="Primal Score" value={`${analysis.score}/100`} icon={Activity} />
                  <StatRow label="Rank" value={analysis.rank} icon={Shield} />
                  <StatRow label="Weaknesses" value={profile.weakness.length} icon={Fingerprint} />
                  <StatRow label="Protocol" value={analysis.dietPlan?.protocolName || "N/A"} icon={Activity} />
              </div>
          </div>

      </div>

      {/* Weakness Analysis */}
      <div className="bg-red-900/10 border border-red-900/30 p-6 rounded-sm">
          <h3 className="text-red-500 text-xs font-bold uppercase font-mono tracking-widest mb-4 flex items-center gap-2">
              <Fingerprint size={14} /> Identified Threats
          </h3>
          <div className="flex flex-wrap gap-2">
              {profile.weakness.map((w, i) => (
                  <span key={i} className="px-3 py-1 bg-red-900/20 border border-red-900/40 text-red-200 text-xs font-mono uppercase rounded-sm">
                      {w}
                  </span>
              ))}
              {profile.weakness.length === 0 && (
                  <span className="text-gray-500 text-xs font-mono italic">No weaknesses identified. (Unlikely)</span>
              )}
          </div>
      </div>

      {/* Danger Zone */}
      <div className="pt-8 border-t border-gray-800">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 p-4 border border-gray-800 text-gray-500 hover:text-white hover:border-gray-600 hover:bg-[#111] transition-all rounded-sm uppercase font-mono text-xs tracking-widest"
          >
              <LogOut size={14} /> Disengage System / Logout
          </button>
          <p className="text-center text-[9px] text-gray-700 mt-4 font-mono uppercase">
              Primal Systems Inc. // Confidential Data
          </p>
      </div>

    </div>
  );
};

export default UserProfileView;
