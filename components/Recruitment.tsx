import React, { useState } from 'react';
import { Users, Copy, Check, Lock, Shield, Gift, ChevronRight } from 'lucide-react';

const Recruitment: React.FC = () => {
  const [linkCopied, setLinkCopied] = useState(false);
  const referralCode = "OP-7X92-BRAVO";
  const recruitCount = 2; // Mock data

  const copyLink = () => {
    navigator.clipboard.writeText(`Join my Warband on PRIMAL. Code: ${referralCode}`);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  return (
    <div className="pb-32 animate-fade-in space-y-6">
       {/* Header */}
       <div className="border-b border-primal-light/30 pb-4 relative">
        <div className="absolute bottom-0 left-0 w-1/3 h-[1px] bg-gradient-to-r from-primal-red to-transparent"></div>
        <div className="flex items-center gap-2 mb-1">
             <Users size={14} className="text-primal-red" />
             <p className="text-[10px] text-primal-red font-mono uppercase tracking-[0.2em]">Squad Operations</p>
        </div>
        <h2 className="text-3xl font-bold font-mono text-white tracking-tighter uppercase">Recruitment</h2>
      </div>

      {/* Main Status Card */}
      <div className="bg-primal-dark border border-primal-light/30 p-6 rounded-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primal-red/5 blur-3xl rounded-full"></div>
        
        <div className="relative z-10 text-center">
            <h3 className="text-sm font-bold text-gray-400 uppercase font-mono tracking-widest mb-2">Current Warband Size</h3>
            <div className="text-5xl font-bold text-white font-mono mb-2">{recruitCount}</div>
            <p className="text-xs text-gray-500 font-mono">OPERATIVES ACTIVE</p>
        </div>

        <div className="mt-6">
            <div className="flex justify-between text-[9px] font-mono text-gray-400 uppercase mb-2">
                <span>Rank: Squad Leader</span>
                <span>Next: Platoon Commander (5)</span>
            </div>
            <div className="w-full bg-black h-2 rounded-full border border-gray-800 overflow-hidden">
                <div className="h-full bg-primal-red w-[40%] shadow-[0_0_10px_#ff2e2e]"></div>
            </div>
        </div>
      </div>

      {/* Referral Link */}
      <div className="space-y-2">
        <p className="text-[10px] font-bold text-gray-500 uppercase font-mono tracking-widest pl-1">Your Uplink Code</p>
        <div 
            onClick={copyLink}
            className="bg-black border border-primal-red/30 p-4 rounded-sm flex justify-between items-center cursor-pointer hover:border-primal-red/60 transition-all group"
        >
            <span className="font-mono text-lg font-bold text-white tracking-wider">{referralCode}</span>
            <div className={`flex items-center gap-2 text-xs font-mono uppercase ${linkCopied ? 'text-green-500' : 'text-primal-red group-hover:text-white'}`}>
                {linkCopied ? 'Encrypted Link Copied' : 'Copy Uplink'} 
                {linkCopied ? <Check size={14} /> : <Copy size={14} />}
            </div>
        </div>
      </div>

      {/* Rewards Ladder */}
      <div className="space-y-3">
        <h3 className="text-[10px] font-bold text-gray-500 uppercase font-mono tracking-widest pl-1 flex items-center gap-2">
            <Gift size={12} /> Recruitment Bounties
        </h3>

        {/* Tier 1 - Unlocked */}
        <div className="bg-[#111] border border-green-900/30 p-4 rounded-sm flex items-center gap-4 opacity-100">
            <div className="p-2 bg-green-500/10 rounded-sm border border-green-500/20 text-green-500">
                <Check size={16} />
            </div>
            <div className="flex-1">
                <h4 className="text-white font-bold font-mono text-xs uppercase tracking-wide">1 Recruit</h4>
                <p className="text-gray-500 text-[10px] uppercase">Unlock 'The Nomad' Archetype</p>
            </div>
            <span className="text-[9px] font-mono text-green-500 uppercase border border-green-900 px-2 py-1 rounded-sm bg-green-900/10">Acquired</span>
        </div>

        {/* Tier 2 - Locked */}
        <div className="bg-[#0a0a0a] border border-gray-800 p-4 rounded-sm flex items-center gap-4 opacity-70">
            <div className="p-2 bg-gray-800 rounded-sm border border-gray-700 text-gray-500">
                <Lock size={16} />
            </div>
            <div className="flex-1">
                <h4 className="text-gray-300 font-bold font-mono text-xs uppercase tracking-wide">5 Recruits</h4>
                <p className="text-gray-600 text-[10px] uppercase">Advanced Biochem Estimator V2</p>
            </div>
            <span className="text-[9px] font-mono text-gray-600 uppercase">Locked</span>
        </div>

         {/* Tier 3 - Locked */}
         <div className="bg-[#0a0a0a] border border-gray-800 p-4 rounded-sm flex items-center gap-4 opacity-50">
            <div className="p-2 bg-gray-800 rounded-sm border border-gray-700 text-gray-500">
                <Lock size={16} />
            </div>
            <div className="flex-1">
                <h4 className="text-gray-300 font-bold font-mono text-xs uppercase tracking-wide">10 Recruits</h4>
                <p className="text-gray-600 text-[10px] uppercase">Join 'Apex' Private Discord</p>
            </div>
            <span className="text-[9px] font-mono text-gray-600 uppercase">Locked</span>
        </div>
      </div>

    </div>
  );
};

export default Recruitment;