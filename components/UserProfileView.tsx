import React, { useState, useEffect } from 'react';
import { UserProfile, AnalysisResult } from '../types';
import { User, Shield, Scale, Activity, Fingerprint, LogOut, ChevronLeft, Edit2, Save, X, AlertTriangle } from 'lucide-react';
import PrimalLogo from './PrimalLogo';

interface UserProfileViewProps {
  profile: UserProfile;
  analysis: AnalysisResult;
  onBack: () => void;
  onUpdateProfile: (profile: UserProfile) => void;
}

const UserProfileView: React.FC<UserProfileViewProps> = ({ profile, analysis, onBack, onUpdateProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<UserProfile>(profile);

  // Sync state if prop changes
  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  const handleChange = (field: keyof UserProfile, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleWeakness = (weakness: string) => {
    setFormData(prev => {
      const current = prev.weakness;
      if (current.includes(weakness)) {
        return { ...prev, weakness: current.filter(w => w !== weakness) };
      } else {
        return { ...prev, weakness: [...current, weakness] };
      }
    });
  };

  const handleSave = () => {
    onUpdateProfile(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
  };

  const handleLogout = () => {
    window.location.reload();
  };
  
  const InputRow = ({ label, field, type = "text", icon: Icon }: { label: string, field: keyof UserProfile, type?: string, icon: any }) => (
    <div className="flex items-center justify-between p-4 border-b border-gray-800 last:border-0 hover:bg-white/5 transition-colors">
        <div className="flex items-center gap-3 text-gray-400">
            <Icon size={16} />
            <span className="text-xs font-mono uppercase tracking-widest">{label}</span>
        </div>
        {isEditing ? (
             <input 
                type={type} 
                value={formData[field] as string | number}
                onChange={(e) => handleChange(field, type === 'number' ? Number(e.target.value) : e.target.value)}
                className="bg-black border border-gray-700 text-white font-mono text-sm p-1 rounded-sm w-32 text-right focus:border-primal-red focus:outline-none"
             />
        ) : (
             <span className="text-white font-mono font-bold text-sm">{formData[field]} {field === 'height' ? 'CM' : field === 'weight' ? 'KG' : field === 'age' ? 'YRS' : ''}</span>
        )}
    </div>
  );

  const SelectRow = ({ label, field, options, icon: Icon }: { label: string, field: keyof UserProfile, options: string[], icon: any }) => (
    <div className="flex items-center justify-between p-4 border-b border-gray-800 last:border-0 hover:bg-white/5 transition-colors">
        <div className="flex items-center gap-3 text-gray-400">
            <Icon size={16} />
            <span className="text-xs font-mono uppercase tracking-widest">{label}</span>
        </div>
        {isEditing ? (
             <select 
                value={formData[field] as string}
                onChange={(e) => handleChange(field, e.target.value)}
                className="bg-black border border-gray-700 text-white font-mono text-sm p-1 rounded-sm text-right focus:border-primal-red focus:outline-none"
             >
                {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
             </select>
        ) : (
             <span className="text-white font-mono font-bold text-sm">{formData[field]}</span>
        )}
    </div>
  );

  return (
    <div className="pb-32 animate-fade-in max-w-2xl mx-auto space-y-6">
      
      {/* Navigation */}
      <div className="flex justify-between items-center mb-4">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors group"
          >
            <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs font-mono uppercase tracking-widest">Return to Command</span>
          </button>

          {!isEditing ? (
            <button 
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 text-primal-red hover:text-white transition-colors font-mono text-xs uppercase tracking-widest bg-primal-red/10 px-3 py-1.5 rounded-sm border border-primal-red/20"
            >
                <Edit2 size={12} /> Edit Profile
            </button>
          ) : (
            <div className="flex gap-2">
                 <button 
                    onClick={handleCancel}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors font-mono text-xs uppercase tracking-widest bg-gray-900 px-3 py-1.5 rounded-sm border border-gray-700"
                >
                    <X size={12} /> Cancel
                </button>
                <button 
                    onClick={handleSave}
                    className="flex items-center gap-2 text-black bg-primal-red hover:bg-white transition-colors font-mono text-xs uppercase tracking-widest px-3 py-1.5 rounded-sm shadow-[0_0_10px_rgba(255,46,46,0.4)]"
                >
                    <Save size={12} /> Save Updates
                </button>
            </div>
          )}
      </div>

      {/* Identity Card */}
      <div className={`glass-panel p-8 rounded-sm relative overflow-hidden group transition-all duration-300 ${isEditing ? 'border-primal-red/50 shadow-[0_0_20px_rgba(255,46,46,0.1)]' : ''}`}>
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

              <div className="text-center md:text-left space-y-2 w-full">
                  {isEditing ? (
                      <div className="space-y-3">
                           <input 
                                type="text"
                                value={formData.name}
                                onChange={(e) => handleChange('name', e.target.value)}
                                className="bg-black border border-gray-700 text-white font-mono text-xl p-2 rounded-sm w-full focus:border-primal-red focus:outline-none uppercase"
                                placeholder="OPERATIVE NAME"
                           />
                           <select 
                                value={formData.archetype}
                                onChange={(e) => handleChange('archetype', e.target.value)}
                                className="bg-black border border-gray-700 text-primal-red font-mono text-sm p-2 rounded-sm w-full focus:border-primal-red focus:outline-none uppercase"
                           >
                                <option value="The Warlord">The Warlord</option>
                                <option value="The Monk">The Monk</option>
                                <option value="The Executive">The Executive</option>
                                <option value="The Nomad">The Nomad</option>
                           </select>
                      </div>
                  ) : (
                      <>
                        <div className="flex items-center justify-center md:justify-start gap-2">
                            <h2 className="text-3xl font-black text-white uppercase tracking-tighter font-mono">{formData.name}</h2>
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_5px_#22c55e]"></div>
                        </div>
                        <p className="text-primal-red font-mono text-sm uppercase tracking-[0.2em]">{formData.archetype}</p>
                        <p className="text-gray-500 text-xs font-mono">OPERATIVE STATUS: ACTIVE</p>
                      </>
                  )}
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
                  <SelectRow label="Sex" field="gender" options={['Male', 'Female']} icon={User} />
                  <InputRow label="Age" field="age" type="number" icon={Activity} />
                  <InputRow label="Height" field="height" type="number" icon={Scale} />
                  <InputRow label="Weight" field="weight" type="number" icon={Scale} />
                  <SelectRow label="Body Fat" field="bodyFat" options={['Lean (<12%)', 'Average (12-20%)', 'High (>20%)']} icon={Activity} />
              </div>
          </div>

          {/* System Stats (Read Only usually, but updated via analysis) */}
           <div className="glass-panel rounded-sm overflow-hidden">
              <div className="bg-[#111] p-3 border-b border-gray-800 flex items-center gap-2">
                  <Shield size={14} className="text-primal-red" />
                  <h3 className="text-[10px] font-bold text-gray-500 uppercase font-mono tracking-widest">System Status</h3>
              </div>
              <div>
                  <div className="flex items-center justify-between p-4 border-b border-gray-800">
                      <div className="flex items-center gap-3 text-gray-400">
                          <Activity size={16} />
                          <span className="text-xs font-mono uppercase tracking-widest">Primal Score</span>
                      </div>
                      <span className="text-white font-mono font-bold text-sm">{analysis.score}/100</span>
                  </div>
                   <div className="flex items-center justify-between p-4 border-b border-gray-800">
                      <div className="flex items-center gap-3 text-gray-400">
                          <Shield size={16} />
                          <span className="text-xs font-mono uppercase tracking-widest">Rank</span>
                      </div>
                      <span className="text-white font-mono font-bold text-sm">{analysis.rank}</span>
                  </div>
                  <div className="flex items-center justify-between p-4 border-b border-gray-800">
                      <div className="flex items-center gap-3 text-gray-400">
                          <Fingerprint size={16} />
                          <span className="text-xs font-mono uppercase tracking-widest">Weaknesses</span>
                      </div>
                      <span className="text-white font-mono font-bold text-sm">{formData.weakness.length} Detected</span>
                  </div>
                  <div className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-3 text-gray-400">
                          <Activity size={16} />
                          <span className="text-xs font-mono uppercase tracking-widest">Protocol</span>
                      </div>
                      <span className="text-white font-mono font-bold text-sm truncate max-w-[150px]">{analysis.dietPlan?.protocolName || "N/A"}</span>
                  </div>
              </div>
          </div>

      </div>

      {/* Weakness Analysis */}
      <div className={`border rounded-sm p-6 transition-colors ${isEditing ? 'bg-black border-gray-700' : 'bg-red-900/10 border-red-900/30'}`}>
          <h3 className="text-red-500 text-xs font-bold uppercase font-mono tracking-widest mb-4 flex items-center gap-2">
              <Fingerprint size={14} /> Identified Threats
          </h3>
          
          {isEditing ? (
              <div className="space-y-3">
                  {['Porn / Cheap Dopamine', 'Sugar / Processed Food', 'Sloth / Procrastination', 'Substance Abuse', 'Cowardice / Fear'].map((weakness) => (
                    <button
                      key={weakness}
                      onClick={() => toggleWeakness(weakness)}
                      className={`w-full p-3 text-left border rounded-sm transition-all font-mono text-xs uppercase tracking-wide flex justify-between items-center ${
                        formData.weakness.includes(weakness)
                          ? 'bg-primal-red/20 border-primal-red text-white'
                          : 'bg-[#111] text-gray-500 border-gray-800 hover:border-gray-600'
                      }`}
                    >
                      {weakness}
                      {formData.weakness.includes(weakness) && <div className="w-2 h-2 bg-primal-red rounded-full shadow-[0_0_5px_red]"></div>}
                    </button>
                  ))}
              </div>
          ) : (
            <div className="flex flex-wrap gap-2">
                {formData.weakness.map((w, i) => (
                    <span key={i} className="px-3 py-1 bg-red-900/20 border border-red-900/40 text-red-200 text-xs font-mono uppercase rounded-sm">
                        {w}
                    </span>
                ))}
                {formData.weakness.length === 0 && (
                    <span className="text-gray-500 text-xs font-mono italic">No weaknesses identified. (Unlikely)</span>
                )}
            </div>
          )}
      </div>

      {/* Danger Zone */}
      {!isEditing && (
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
      )}

    </div>
  );
};

export default UserProfileView;