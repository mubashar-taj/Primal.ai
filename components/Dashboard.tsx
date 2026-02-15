import React, { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { AnalysisResult, UserProfile } from '../types';
import { Activity, Zap, Shield, Crown, Skull, TrendingUp, Dna, Brain, HeartPulse, Crosshair, Hexagon, Share2, FileText } from 'lucide-react';
import ShareDossier from './ShareDossier';
import BioReport from './BioReport';

interface DashboardProps {
  analysis: AnalysisResult;
  profile: UserProfile;
}

const RankBadge = ({ rank }: { rank: string }) => {
  let color = "text-gray-500 border-gray-700";
  let glow = "";
  let Icon = Shield;
  
  if (rank === 'Recruit') { color = "text-gray-400 border-gray-600"; }
  if (rank === 'Operator') { color = "text-blue-400 border-blue-900/50 bg-blue-900/10"; Icon = Zap; glow="shadow-[0_0_10px_rgba(59,130,246,0.3)]"; }
  if (rank === 'Elite') { color = "text-red-500 border-red-900/50 bg-red-900/10"; Icon = Skull; glow="shadow-[0_0_15px_rgba(239,68,68,0.4)]"; }
  if (rank === 'Apex') { color = "text-yellow-500 border-yellow-900/50 bg-yellow-900/10"; Icon = Crown; glow="shadow-[0_0_20px_rgba(234,179,8,0.4)]"; }

  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-sm border ${color} ${glow} backdrop-blur-md`}>
      <Icon size={12} strokeWidth={3} />
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] font-mono">{rank}</span>
    </div>
  );
};

const BioStat = ({ label, value, unit, status, icon: Icon }: { label: string, value: string | number, unit?: string, status: 'good' | 'bad' | 'neutral', icon: any }) => (
  <div className="bg-primal-dark/50 border border-primal-light/30 p-4 rounded-sm relative group overflow-hidden hover:border-primal-red/40 transition-all duration-300">
    <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-20 transition-opacity text-white">
        <Icon size={48} strokeWidth={1} />
    </div>
    <div className="flex items-center gap-2 mb-2">
        <div className={`w-1 h-1 rounded-full ${status === 'good' ? 'bg-green-500 shadow-[0_0_5px_#22c55e]' : 'bg-primal-red shadow-[0_0_5px_#ff2e2e]'}`}></div>
        <p className="text-[9px] text-gray-500 font-mono uppercase tracking-widest">{label}</p>
    </div>
    <div className="relative z-10">
        <span className={`text-2xl font-bold font-mono tracking-tighter ${status === 'good' ? 'text-white' : status === 'bad' ? 'text-primal-red text-glow' : 'text-gray-400'}`}>
            {value}
        </span>
        {unit && <span className="text-[10px] text-gray-600 ml-1 font-mono uppercase">{unit}</span>}
    </div>
  </div>
);

const CircularScore = ({ score }: { score: number }) => {
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
        <div className="relative flex items-center justify-center w-64 h-64 mx-auto">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-primal-red/5 blur-3xl rounded-full"></div>
            
            <svg className="transform -rotate-90 w-full h-full drop-shadow-[0_0_10px_rgba(255,46,46,0.3)]">
                {/* Track */}
                <circle
                    cx="50%"
                    cy="50%"
                    r={radius}
                    stroke="#1a1a1a"
                    strokeWidth="8"
                    fill="transparent"
                />
                {/* Progress */}
                <circle
                    cx="50%"
                    cy="50%"
                    r={radius}
                    stroke="#ff2e2e"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="square" // Sharper edges
                    className="transition-all duration-1000 ease-out"
                />
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-6xl font-bold font-mono text-white tracking-tighter text-glow">{score}</span>
                <span className="text-[10px] text-primal-red font-mono uppercase tracking-[0.3em] mt-1">Optimal</span>
            </div>
            
            {/* Decorative HUD Elements */}
            <div className="absolute top-0 bottom-0 left-0 right-0 border border-primal-light/20 rounded-full animate-pulse-slow pointer-events-none scale-110"></div>
            <div className="absolute top-4 bottom-4 left-4 right-4 border border-dashed border-primal-light/10 rounded-full pointer-events-none animate-[spin_10s_linear_infinite]"></div>
        </div>
    );
};

const Dashboard: React.FC<DashboardProps> = ({ analysis, profile }) => {
  const [showShare, setShowShare] = useState(false);
  const [showReport, setShowReport] = useState(false);

  // Dynamic Thresholds for Gender
  const isMale = profile.gender === 'Male';
  const tThreshold = isMale ? 600 : 30; // Male: 600ng/dl, Female: 30ng/dl
  const freeTThreshold = isMale ? 15 : 2; // Male: 15pg/ml, Female: 2pg/ml

  const radarData = [
    { subject: 'SLEEP', A: (profile.sleepHours / 10) * 100, fullMark: 100 },
    { subject: 'DIET', A: profile.dietQuality === 'Carnivore/Paleo' ? 95 : profile.dietQuality === 'Clean' ? 80 : 50, fullMark: 100 },
    { subject: 'STRESS', A: profile.stressLevel === 'Low' ? 90 : profile.stressLevel === 'Extreme' ? 30 : 60, fullMark: 100 },
    { subject: 'OUTPUT', A: (profile.exerciseFrequency / 7) * 100, fullMark: 100 },
    { subject: 'FOCUS', A: 70, fullMark: 100 },
    { subject: 'T-LEVEL', A: analysis.score, fullMark: 100 },
  ];

  const chartData = analysis.prediction && analysis.prediction.length > 0 
    ? analysis.prediction 
    : Array.from({ length: 10 }, (_, i) => ({ day: (i + 1) * 3, currentPath: 60, optimizedPath: 60 + (i * 2) }));

  return (
    <div className="space-y-8 pb-32 animate-fade-in relative">
      {showShare && <ShareDossier profile={profile} analysis={analysis} onClose={() => setShowShare(false)} />}
      {showReport && <BioReport profile={profile} analysis={analysis} onClose={() => setShowReport(false)} />}

      {/* Identity Header */}
      <div className="flex justify-between items-end border-b border-primal-light/30 pb-4 relative">
        <div className="absolute bottom-0 left-0 w-1/3 h-[1px] bg-gradient-to-r from-primal-red to-transparent"></div>
        <div>
          <div className="flex items-center gap-2 mb-1">
             <Hexagon size={14} className="text-primal-red fill-primal-red/20" />
             <p className="text-[10px] text-primal-red font-mono uppercase tracking-[0.2em]">{profile.archetype} // ID: {profile.name.substring(0,3).toUpperCase() || "UNK"}</p>
          </div>
          <h2 className="text-3xl font-bold font-mono text-white tracking-tighter uppercase">{profile.name || "OPERATOR"}</h2>
        </div>
        <RankBadge rank={analysis.rank || 'Recruit'} />
      </div>

      {/* Main HUD Display */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-8 rounded-sm relative flex flex-col items-center justify-center min-h-[350px]">
           {/* Corner Brackets */}
           <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-primal-red opacity-50"></div>
           <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-primal-red opacity-50"></div>
           <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-primal-red opacity-50"></div>
           <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-primal-red opacity-50"></div>
           
           <CircularScore score={analysis.score} />
           
           <div className="mt-6 flex flex-wrap justify-center gap-3">
             {/* Report Button (Professional) */}
             <button
                onClick={() => setShowReport(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white text-black font-bold font-mono uppercase text-[10px] tracking-widest rounded-full hover:bg-gray-200 transition-colors"
             >
                <FileText size={12} /> Medical Report
             </button>
             
             {/* Viral Hook: Share Button */}
             <button 
                onClick={() => setShowShare(true)}
                className="flex items-center gap-2 px-4 py-2 bg-primal-red text-black font-bold font-mono uppercase text-[10px] tracking-widest rounded-full hover:bg-white transition-colors shadow-[0_0_15px_rgba(255,46,46,0.4)]"
             >
                <Share2 size={12} /> Transmit Intel
             </button>
           </div>
        </div>

        <div className="flex flex-col gap-4">
            <div className="glass-panel p-5 rounded-sm flex-1 flex flex-col justify-center">
                 <h3 className="text-[10px] font-bold text-gray-500 uppercase mb-4 font-mono tracking-widest flex items-center gap-2">
                    <Crosshair size={12} /> Biological Directives
                 </h3>
                 <div className="space-y-3">
                    {analysis.recommendations.map((rec, i) => (
                    <div key={i} className="group flex items-center gap-4 p-3 border border-transparent hover:border-primal-light/30 hover:bg-white/5 transition-all rounded-sm cursor-none">
                        <span className="text-primal-red font-mono font-bold text-sm opacity-50 group-hover:opacity-100">0{i + 1}</span>
                        <span className="text-xs text-gray-300 font-mono tracking-tight uppercase group-hover:text-white group-hover:tracking-normal transition-all">{rec}</span>
                    </div>
                    ))}
                 </div>
            </div>
            
            {/* Mini Stats Row */}
            <div className="grid grid-cols-2 gap-4">
                 <div className="bg-primal-dark border border-primal-light/30 p-4 rounded-sm">
                    <p className="text-[9px] text-gray-500 font-mono uppercase tracking-widest">Streak</p>
                    <p className="text-xl font-bold text-white font-mono mt-1">12 <span className="text-xs text-primal-red">DAYS</span></p>
                 </div>
                 <div className="bg-primal-dark border border-primal-light/30 p-4 rounded-sm">
                    <p className="text-[9px] text-gray-500 font-mono uppercase tracking-widest">Focus</p>
                    <p className="text-xl font-bold text-white font-mono mt-1">HIGH</p>
                 </div>
            </div>
        </div>
      </div>

      {/* Biological Estimation Panel */}
      <div>
        <div className="flex items-center gap-2 mb-4 opacity-70">
            <Dna size={14} className="text-primal-red" />
            <h3 className="text-xs font-bold text-white uppercase font-mono tracking-widest">Biological Metrics Engine</h3>
            <div className="h-[1px] flex-1 bg-primal-light/30"></div>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <BioStat 
                label="TESTOSTERONE" 
                value={analysis.biomarkers?.testosterone || 550} 
                unit="ng/dL" 
                status={analysis.biomarkers?.testosterone > tThreshold ? 'good' : 'bad'}
                icon={Activity} 
            />
             <BioStat 
                label="FREE T" 
                value={analysis.biomarkers?.freeTestosterone || 12} 
                unit="pg/mL" 
                status={analysis.biomarkers?.freeTestosterone > freeTThreshold ? 'good' : 'bad'}
                icon={Zap} 
            />
             <BioStat 
                label="CORTISOL" 
                value={analysis.biomarkers?.cortisol || 'High'} 
                unit="" 
                status={analysis.biomarkers?.cortisol === 'Optimal' || analysis.biomarkers?.cortisol === 'Low' ? 'good' : 'bad'}
                icon={HeartPulse} 
            />
             <BioStat 
                label="METABOLIC AGE" 
                value={analysis.biomarkers?.metabolicAge || profile.age} 
                unit="YRS" 
                status={analysis.biomarkers?.metabolicAge <= profile.age ? 'good' : 'bad'}
                icon={Brain} 
            />
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-sm min-h-[300px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[10px] font-bold text-gray-500 uppercase font-mono tracking-widest flex items-center gap-2">
                <TrendingUp size={12} /> Trajectory Projection
            </h3>
            <div className="flex gap-4 text-[9px] font-mono uppercase">
                <span className="flex items-center gap-1 text-gray-500"><div className="w-1.5 h-1.5 bg-gray-600"></div> Decay</span>
                <span className="flex items-center gap-1 text-primal-red"><div className="w-1.5 h-1.5 bg-primal-red shadow-[0_0_5px_red]"></div> Growth</span>
            </div>
          </div>
          
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorOpt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff2e2e" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#ff2e2e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
                <XAxis dataKey="day" stroke="#333" fontSize={9} tickLine={false} axisLine={false} tickFormatter={(val) => `D-${val}`} fontFamily="JetBrains Mono" />
                <YAxis stroke="#333" fontSize={9} tickLine={false} axisLine={false} domain={[0, 100]} fontFamily="JetBrains Mono" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#050505', border: '1px solid #333', borderRadius: '0px', fontFamily: 'JetBrains Mono' }}
                  itemStyle={{ fontSize: '10px', textTransform: 'uppercase' }}
                  labelStyle={{ color: '#666', fontSize: '9px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="optimizedPath" 
                  stroke="#ff2e2e" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorOpt)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="currentPath" 
                  stroke="#404040" 
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  fill="transparent" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Radar Metric Web */}
        <div className="glass-panel p-6 rounded-sm flex flex-col items-center justify-center relative">
          <div className="absolute top-3 left-3 text-[9px] text-gray-600 font-mono tracking-widest uppercase">Attribute Matrix</div>
          <div className="h-[220px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="65%" data={radarData}>
                <PolarGrid stroke="#1a1a1a" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#666', fontSize: 9, fontFamily: 'JetBrains Mono', fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Stats"
                  dataKey="A"
                  stroke="#ff2e2e"
                  strokeWidth={2}
                  fill="#ff2e2e"
                  fillOpacity={0.2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
