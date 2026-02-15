import React, { useState, useEffect } from 'react';
import { UserProfile, Archetype } from '../types';
import { ChevronRight, Shield, Sword, Brain, Crown, AlertTriangle, Fingerprint, Ruler, Weight, Flame, Sun, Activity, Moon } from 'lucide-react';
import PrimalLogo from './PrimalLogo';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
  isAnalyzing: boolean;
}

interface ArchetypeCardProps {
  type: Archetype;
  icon: any;
  desc: string;
  selected: boolean;
  onClick: () => void;
}

const ArchetypeCard: React.FC<ArchetypeCardProps> = ({ 
  type, 
  icon: Icon, 
  desc, 
  selected, 
  onClick 
}) => (
  <button 
    onClick={onClick}
    className={`w-full relative overflow-hidden p-6 rounded-sm border transition-all duration-300 text-left group ${
      selected 
        ? 'bg-primal-red/5 border-primal-red shadow-[0_0_20px_rgba(255,46,46,0.2)]' 
        : 'bg-[#111] border-white/10 hover:border-white/30'
    }`}
  >
    {/* Active indicator */}
    {selected && <div className="absolute top-0 left-0 w-1 h-full bg-primal-red"></div>}
    
    <div className="flex items-start gap-4 relative z-10">
        <div className={`p-3 rounded-sm border ${selected ? 'bg-primal-red text-black border-primal-red' : 'bg-black border-white/20 text-gray-500 group-hover:text-white'}`}>
            <Icon size={24} strokeWidth={selected ? 2.5 : 1.5} />
        </div>
        <div>
            <h3 className={`text-lg font-bold font-mono uppercase tracking-widest ${selected ? 'text-white text-glow' : 'text-gray-400 group-hover:text-white'}`}>{type}</h3>
            <p className="text-xs text-gray-500 mt-1 font-mono">{desc}</p>
        </div>
    </div>
  </button>
);

interface InputGroupProps {
  label: string;
  icon: any;
  children: React.ReactNode;
}

const InputGroup: React.FC<InputGroupProps> = ({ label, icon: Icon, children }) => (
  <div className="space-y-2">
    <label className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase font-mono tracking-wider">
      <Icon size={12} className="text-primal-red" /> {label}
    </label>
    {children}
  </div>
);

interface SelectButtonProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

const SelectButton: React.FC<SelectButtonProps> = ({ label, selected, onClick }) => (
  <button
    onClick={onClick}
    className={`p-3 text-[10px] font-bold border rounded-sm uppercase tracking-wider transition-all w-full ${
      selected 
        ? 'bg-primal-red border-primal-red text-black shadow-[0_0_10px_rgba(255,46,46,0.3)]' 
        : 'bg-black border-gray-800 text-gray-500 hover:border-gray-600'
    }`}
  >
    {label}
  </button>
);

const Onboarding: React.FC<OnboardingProps> = ({ onComplete, isAnalyzing }) => {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    gender: 'Male',
    age: 25,
    height: 178, // cm
    weight: 75, // kg
    bodyFat: 'Average (12-20%)',
    sleepHours: 7,
    dietQuality: 'Average',
    stressLevel: 'Moderate',
    sunlight: 'Moderate',
    exerciseFrequency: 3,
    exerciseStyle: 'Hybrid',
    primaryGoal: 'Testosterone',
    archetype: 'The Warlord',
    weakness: []
  });

  const handleChange = (field: keyof UserProfile, value: any) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const toggleWeakness = (weakness: string) => {
    setProfile(prev => {
      const current = prev.weakness;
      if (current.includes(weakness)) {
        return { ...prev, weakness: current.filter(w => w !== weakness) };
      } else {
        return { ...prev, weakness: [...current, weakness] };
      }
    });
  };

  const [bootSequence, setBootSequence] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setBootSequence(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isAnalyzing) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-8 animate-fade-in px-6 text-center">
        <div className="relative">
            <div className="absolute inset-0 bg-primal-red blur-xl opacity-20 animate-pulse"></div>
            <PrimalLogo size={80} animated className="text-primal-red relative z-10" />
        </div>
        <div>
          <h2 className="text-3xl font-bold font-mono uppercase tracking-widest text-white mb-2 text-glow">
            Analyzing
          </h2>
          <p className="text-primal-red font-mono text-xs tracking-[0.3em] animate-pulse">BIOLOGICAL SYNTHESIS IN PROGRESS</p>
        </div>
        <div className="w-64 h-1 bg-gray-900 rounded-full overflow-hidden border border-gray-800">
          <div className="h-full bg-primal-red animate-[scan_2s_linear_infinite]" />
        </div>
        <div className="font-mono text-[10px] text-gray-600 space-y-1">
            <p>Calibrating for Biological Sex: {profile.gender.toUpperCase()}</p>
            <p>Calculating BMI & Metabolic Load...</p>
            <p>Estimating Hormonal Baseline...</p>
        </div>
      </div>
    );
  }

  if (bootSequence) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] font-mono text-xs md:text-sm text-green-500 space-y-2 p-8 bg-black">
        <p className="typewriter">> BIOS_CHECK... OK</p>
        <p className="typewriter delay-100">> CONNECTING_NEURAL_NET... OK</p>
        <p className="typewriter delay-200">> AUTH_TOKEN_VERIFIED... OK</p>
        <p className="typewriter delay-300">> LOADING_PRIMAL_KERNEL...</p>
        <p className="animate-pulse text-primal-red mt-4 text-glow">>> WAKE UP, OPERATOR.</p>
      </div>
    );
  }

  const steps = [
    { title: "The Pact", subtitle: "Accept the terms" },
    { title: "Identity", subtitle: "Biological Sex" },
    { title: "Archetype", subtitle: "Select your Class" },
    { title: "Bio-Stats", subtitle: "Physical Frame" },
    { title: "Lifestyle", subtitle: "Daily Habits" },
    { title: "Threat", subtitle: "Identify weakness" },
  ];

  return (
    <div className="max-w-xl mx-auto pt-6 pb-20">
      {/* Progress Header */}
      <div className="mb-10">
        <div className="flex justify-between items-end mb-4 border-b border-gray-800 pb-2">
          <div>
             <span className="text-primal-red font-mono text-[10px] uppercase tracking-[0.2em] flex items-center gap-2">
                <span className="w-2 h-2 bg-primal-red rounded-full animate-pulse"></span>
                Sequence 0{step + 1}
             </span>
             <h2 className="text-3xl font-bold text-white uppercase tracking-tighter font-mono mt-1">
               {steps[step].title}
             </h2>
          </div>
        </div>
        <div className="flex gap-1">
          {steps.map((_, i) => (
            <div key={i} className={`h-0.5 flex-1 transition-all duration-500 ${i <= step ? 'bg-primal-red shadow-[0_0_5px_red]' : 'bg-gray-800'}`} />
          ))}
        </div>
      </div>

      <div className="space-y-6 animate-fade-in">
        
        {/* Step 0: The Contract */}
        {step === 0 && (
          <div className="bg-black border border-primal-red/50 p-8 rounded-sm text-center space-y-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primal-red to-transparent opacity-50"></div>
            
            <PrimalLogo size={64} className="mx-auto text-white opacity-90" />
            
            <div className="space-y-4">
                <h3 className="text-xl font-bold text-white uppercase tracking-widest font-mono">Mission Briefing</h3>
                <p className="text-gray-400 text-sm leading-relaxed font-mono">
                PRIMAL is a weapon for your biology. 
                It requires total honesty and absolute discipline. 
                Comfort is the enemy.
                <br/><br/>
                Do you accept the mission?
                </p>
            </div>
            
            <button 
              onClick={() => setStep(1)}
              className="w-full bg-white text-black py-4 rounded-sm font-bold uppercase tracking-[0.2em] hover:bg-gray-200 transition-all hover:scale-[1.02]"
            >
              Initialize System
            </button>
          </div>
        )}

        {/* Step 1: Biological Sex (New) */}
        {step === 1 && (
            <div className="space-y-6">
                <p className="text-gray-500 text-xs font-mono mb-4 uppercase tracking-wider text-center">Confirm Biological Sex for Hormonal Baseline</p>
                <div className="grid grid-cols-2 gap-4">
                    <button 
                        onClick={() => handleChange('gender', 'Male')}
                        className={`p-8 border-2 rounded-sm flex flex-col items-center gap-4 transition-all group ${
                            profile.gender === 'Male' 
                            ? 'bg-primal-red/10 border-primal-red shadow-[0_0_20px_rgba(255,46,46,0.2)]' 
                            : 'bg-[#111] border-gray-800 hover:border-gray-600'
                        }`}
                    >
                        <Sword size={40} className={profile.gender === 'Male' ? 'text-primal-red' : 'text-gray-600 group-hover:text-white'} />
                        <span className={`font-bold font-mono uppercase tracking-widest ${profile.gender === 'Male' ? 'text-white' : 'text-gray-500'}`}>Male</span>
                    </button>

                    <button 
                        onClick={() => handleChange('gender', 'Female')}
                        className={`p-8 border-2 rounded-sm flex flex-col items-center gap-4 transition-all group ${
                            profile.gender === 'Female' 
                            ? 'bg-primal-red/10 border-primal-red shadow-[0_0_20px_rgba(255,46,46,0.2)]' 
                            : 'bg-[#111] border-gray-800 hover:border-gray-600'
                        }`}
                    >
                        <Activity size={40} className={profile.gender === 'Female' ? 'text-primal-red' : 'text-gray-600 group-hover:text-white'} />
                        <span className={`font-bold font-mono uppercase tracking-widest ${profile.gender === 'Female' ? 'text-white' : 'text-gray-500'}`}>Female</span>
                    </button>
                </div>
                <p className="text-center text-[10px] text-gray-600 font-mono">
                    *Calibration of BMI and T-Level baselines depends on this input.
                </p>
            </div>
        )}

        {/* Step 2: Archetype */}
        {step === 2 && (
          <div className="space-y-4">
            <p className="text-gray-500 text-xs font-mono mb-4 uppercase tracking-wider text-center">Select Operational Class</p>
            <ArchetypeCard 
              type="The Warlord" 
              icon={Sword} 
              desc="Aggression. Strength. Conquest."
              selected={profile.archetype === 'The Warlord'}
              onClick={() => handleChange('archetype', 'The Warlord')}
            />
            <ArchetypeCard 
              type="The Monk" 
              icon={Brain} 
              desc="Focus. Clarity. Control."
              selected={profile.archetype === 'The Monk'}
              onClick={() => handleChange('archetype', 'The Monk')}
            />
            <ArchetypeCard 
              type="The Executive" 
              icon={Crown} 
              desc="Status. Wealth. Influence."
              selected={profile.archetype === 'The Executive'}
              onClick={() => handleChange('archetype', 'The Executive')}
            />
            <ArchetypeCard 
              type="The Nomad" 
              icon={Fingerprint} 
              desc="Adaptability. Freedom. Skill."
              selected={profile.archetype === 'The Nomad'}
              onClick={() => handleChange('archetype', 'The Nomad')}
            />
          </div>
        )}

        {/* Step 3: Physical Bio-Stats */}
        {step === 3 && (
          <div className="space-y-6 bg-[#0a0a0a] p-6 rounded-sm border border-gray-800">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2 font-mono tracking-wider">Operative ID</label>
              <input 
                type="text" 
                value={profile.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full bg-[#111] border border-gray-700 text-white p-4 rounded-sm focus:border-primal-red focus:outline-none font-mono tracking-widest text-lg placeholder:text-gray-800 transition-colors"
                placeholder="ENTER_CODENAME"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <InputGroup label="Height (cm)" icon={Ruler}>
                    <input 
                        type="number" 
                        value={profile.height}
                        onChange={(e) => handleChange('height', Number(e.target.value))}
                        className="w-full bg-[#111] border border-gray-700 text-white p-4 rounded-sm focus:border-primal-red focus:outline-none font-mono text-lg"
                    />
                </InputGroup>
                <InputGroup label="Weight (kg)" icon={Weight}>
                    <input 
                        type="number" 
                        value={profile.weight}
                        onChange={(e) => handleChange('weight', Number(e.target.value))}
                        className="w-full bg-[#111] border border-gray-700 text-white p-4 rounded-sm focus:border-primal-red focus:outline-none font-mono text-lg"
                    />
                </InputGroup>
                <InputGroup label="Age (Yrs)" icon={Activity}>
                    <input 
                        type="number" 
                        value={profile.age}
                        onChange={(e) => handleChange('age', Number(e.target.value))}
                        className="w-full bg-[#111] border border-gray-700 text-white p-4 rounded-sm focus:border-primal-red focus:outline-none font-mono text-lg"
                    />
                </InputGroup>
                <div className="flex items-end">
                    <div className="text-gray-600 text-[10px] font-mono p-2">
                        Accurate anthropometry increases prediction validity.
                    </div>
                </div>
            </div>

            <InputGroup label="Body Fat Estimate" icon={Activity}>
                <div className="grid grid-cols-3 gap-2">
                    {['Lean (<12%)', 'Average (12-20%)', 'High (>20%)'].map((opt) => (
                        <SelectButton 
                            key={opt}
                            label={opt.split(' ')[0]} 
                            selected={profile.bodyFat === opt} 
                            onClick={() => handleChange('bodyFat', opt)} 
                        />
                    ))}
                </div>
            </InputGroup>
          </div>
        )}

        {/* Step 4: Lifestyle Data */}
        {step === 4 && (
            <div className="space-y-6 bg-[#0a0a0a] p-6 rounded-sm border border-gray-800">
                
                <div className="grid grid-cols-2 gap-4">
                    <InputGroup label="Avg Sleep" icon={Moon}>
                         <input 
                            type="number" 
                            value={profile.sleepHours}
                            onChange={(e) => handleChange('sleepHours', Number(e.target.value))}
                            className="w-full bg-[#111] border border-gray-700 text-white p-4 rounded-sm focus:border-primal-red focus:outline-none font-mono text-lg"
                        />
                    </InputGroup>
                    <InputGroup label="Weekly Training" icon={Flame}>
                         <input 
                            type="number" 
                            value={profile.exerciseFrequency}
                            onChange={(e) => handleChange('exerciseFrequency', Number(e.target.value))}
                            className="w-full bg-[#111] border border-gray-700 text-white p-4 rounded-sm focus:border-primal-red focus:outline-none font-mono text-lg"
                        />
                    </InputGroup>
                </div>

                <InputGroup label="Fuel Quality" icon={Shield}>
                    <div className="grid grid-cols-2 gap-2">
                        {['Processed', 'Average', 'Whole Foods', 'Carnivore/Paleo'].map((type) => (
                            <SelectButton key={type} label={type} selected={profile.dietQuality === type} onClick={() => handleChange('dietQuality', type)} />
                        ))}
                    </div>
                </InputGroup>

                <InputGroup label="Sunlight Exposure" icon={Sun}>
                    <div className="grid grid-cols-3 gap-2">
                        {['Low (Indoor)', 'Moderate', 'High (Outdoor)'].map((opt) => (
                             <SelectButton key={opt} label={opt.split(' ')[0]} selected={profile.sunlight === opt} onClick={() => handleChange('sunlight', opt)} />
                        ))}
                    </div>
                </InputGroup>
                
                 <InputGroup label="Training Style" icon={Activity}>
                    <div className="grid grid-cols-2 gap-2">
                        {['Sedentary', 'Cardio', 'Hybrid', 'Heavy Lifting'].map((opt) => (
                             <SelectButton key={opt} label={opt} selected={profile.exerciseStyle === opt} onClick={() => handleChange('exerciseStyle', opt)} />
                        ))}
                    </div>
                </InputGroup>

                <InputGroup label="Stress Load" icon={Brain}>
                    <div className="grid grid-cols-4 gap-2">
                        {['Low', 'Moderate', 'High', 'Extreme'].map((opt) => (
                             <SelectButton key={opt} label={opt} selected={profile.stressLevel === opt} onClick={() => handleChange('stressLevel', opt)} />
                        ))}
                    </div>
                </InputGroup>

            </div>
        )}

        {/* Step 5: The Enemy (Weakness) */}
        {step === 5 && (
          <div className="space-y-6">
             <div className="bg-red-900/5 border border-red-500/20 p-4 rounded-sm flex items-start gap-4">
                <AlertTriangle className="text-primal-red shrink-0 animate-pulse" />
                <p className="text-xs text-red-200/70 font-mono">
                  Identify threats to your potential. Select all that apply.
                </p>
             </div>

             <div>
                <div className="space-y-3">
                  {['Porn / Cheap Dopamine', 'Sugar / Processed Food', 'Sloth / Procrastination', 'Substance Abuse', 'Cowardice / Fear'].map((weakness) => (
                    <button
                      key={weakness}
                      onClick={() => toggleWeakness(weakness)}
                      className={`w-full p-4 text-left border rounded-sm transition-all font-mono text-sm uppercase tracking-wide flex justify-between items-center ${
                        profile.weakness.includes(weakness)
                          ? 'bg-white text-black border-white font-bold shadow-[0_0_15px_rgba(255,255,255,0.3)]'
                          : 'bg-[#111] text-gray-500 border-gray-800 hover:border-gray-500'
                      }`}
                    >
                      {weakness}
                      {profile.weakness.includes(weakness) && <div className="w-2 h-2 bg-primal-red rounded-full"></div>}
                    </button>
                  ))}
                </div>
             </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between pt-8 border-t border-gray-800">
          {step > 0 && (
            <button onClick={() => setStep(s => s - 1)} className="text-gray-600 hover:text-white font-mono text-xs uppercase tracking-widest">
              [ ABORT STEP ]
            </button>
          )}
          
          <div className="ml-auto">
            {step < 5 ? (
              <button 
                onClick={() => setStep(s => s + 1)}
                className="bg-[#1a1a1a] text-white px-8 py-3 rounded-sm font-bold uppercase hover:bg-[#252525] flex items-center gap-2 border border-gray-700 font-mono text-xs tracking-widest"
              >
                Execute <ChevronRight size={14} />
              </button>
            ) : (
              <button 
                onClick={() => onComplete(profile)}
                className="bg-primal-red text-black px-10 py-4 rounded-sm font-bold uppercase hover:bg-red-500 flex items-center gap-2 shadow-[0_0_20px_rgba(255,46,46,0.5)] disabled:opacity-50 disabled:shadow-none transition-all font-mono tracking-widest text-sm"
              >
                [ UPLOAD TO CORE ]
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;