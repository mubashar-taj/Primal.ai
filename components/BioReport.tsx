import React from 'react';
import { AnalysisResult, UserProfile } from '../types';
import { X, Printer, FileText, TriangleAlert, Activity } from 'lucide-react';
import PrimalLogo from './PrimalLogo';

interface BioReportProps {
  profile: UserProfile;
  analysis: AnalysisResult;
  onClose: () => void;
}

const BioReport: React.FC<BioReportProps> = ({ profile, analysis, onClose }) => {
  const isMale = profile.gender === 'Male';
  const rangeT = isMale ? "300 - 1000 ng/dL" : "15 - 70 ng/dL";
  const rangeFreeT = isMale ? "9 - 25 pg/mL" : "0.8 - 10 pg/mL";
  
  // Logic to determine status badge color/text based on gender-specific thresholds
  const getTStatus = (val: number) => {
      if (isMale) {
          if (val < 450) return { label: 'LOW', color: 'bg-red-100 text-red-700' };
          if (val > 800) return { label: 'OPTIMAL', color: 'bg-green-100 text-green-700' };
          return { label: 'AVG', color: 'bg-yellow-100 text-yellow-700' };
      } else {
          if (val < 20) return { label: 'LOW', color: 'bg-red-100 text-red-700' };
          if (val > 45) return { label: 'OPTIMAL', color: 'bg-green-100 text-green-700' };
          return { label: 'AVG', color: 'bg-yellow-100 text-yellow-700' };
      }
  };

  const getFreeTStatus = (val: number) => {
      if (isMale) {
          if (val < 12) return { label: 'SUB-OPT', color: 'bg-yellow-100 text-yellow-700' };
          return { label: 'OPTIMAL', color: 'bg-green-100 text-green-700' };
      } else {
           if (val < 1.5) return { label: 'LOW', color: 'bg-yellow-100 text-yellow-700' };
           return { label: 'OPTIMAL', color: 'bg-green-100 text-green-700' };
      }
  }

  const tStatus = getTStatus(analysis.biomarkers.testosterone);
  const freeTStatus = getFreeTStatus(analysis.biomarkers.freeTestosterone);

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm overflow-y-auto">
      <div className="min-h-screen flex items-start md:items-center justify-center p-0 md:p-4">
        
        {/* Floating Controls */}
        <div className="fixed top-4 right-4 flex gap-2 z-[110]">
            <button onClick={() => window.print()} className="bg-white text-black p-2 md:p-3 rounded-full hover:bg-gray-200 transition-colors shadow-lg print:hidden">
                <Printer size={20} />
            </button>
            <button onClick={onClose} className="bg-primal-red text-black p-2 md:p-3 rounded-full hover:bg-red-500 transition-colors shadow-lg print:hidden">
                <X size={20} />
            </button>
        </div>

        {/* PAPER DOCUMENT CONTAINER */}
        <div className="bg-white text-black w-full md:max-w-3xl min-h-screen md:min-h-[1100px] p-6 md:p-12 shadow-2xl relative">
            
            {/* Watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] overflow-hidden">
                <div className="border-[10px] md:border-[20px] border-black w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full flex items-center justify-center transform -rotate-12">
                     <span className="text-4xl md:text-6xl font-black uppercase tracking-widest text-center">Confi<br/>dential</span>
                </div>
            </div>

            {/* Header */}
            <div className="border-b-4 border-black pb-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tighter mb-2">Biological Intelligence Report</h1>
                    <div className="flex flex-wrap gap-2 md:gap-4 text-[10px] md:text-xs font-mono uppercase tracking-widest text-gray-600">
                        <span>Ref: {Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                        <span>Date: {new Date().toLocaleDateString()}</span>
                        <span>Class: Restricted</span>
                    </div>
                </div>
                <div className="text-left md:text-right flex items-center md:block gap-2">
                    <PrimalLogo size={48} className="text-black mb-0 md:mb-1" />
                    <span className="text-[10px] font-bold uppercase tracking-widest block">Primal Systems Inc.</span>
                </div>
            </div>

            {/* Subject Profile */}
            <div className="bg-gray-100 p-4 md:p-6 mb-8 border border-gray-300">
                <h3 className="text-sm font-bold uppercase border-b border-gray-300 pb-2 mb-4 flex items-center gap-2">
                    <Activity size={16} /> Subject Profile
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 font-mono text-sm">
                    <div>
                        <span className="block text-gray-500 text-xs uppercase">Name</span>
                        <span className="font-bold truncate block">{profile.name || "N/A"}</span>
                    </div>
                    <div>
                        <span className="block text-gray-500 text-xs uppercase">Sex / Age</span>
                        <span className="font-bold">{profile.gender} / {profile.age}</span>
                    </div>
                     <div>
                        <span className="block text-gray-500 text-xs uppercase">BMI (Est)</span>
                        <span className="font-bold">{(profile.weight / ((profile.height/100) ** 2)).toFixed(1)}</span>
                    </div>
                     <div>
                        <span className="block text-gray-500 text-xs uppercase">Primal Score</span>
                        <span className="font-bold text-xl">{analysis.score}/100</span>
                    </div>
                </div>
            </div>

            {/* Lab Data Grid */}
            <div className="mb-8 overflow-x-auto">
                <h3 className="text-sm font-bold uppercase border-b-2 border-black pb-2 mb-4">Estimated Biomarker Analysis</h3>
                <table className="w-full text-sm text-left border-collapse min-w-[300px]">
                    <thead>
                        <tr className="bg-black text-white font-mono uppercase text-xs">
                            <th className="p-2 md:p-3">Marker</th>
                            <th className="p-2 md:p-3">Est. Value</th>
                            <th className="p-2 md:p-3 hidden md:table-cell">Ref Range ({profile.gender === 'Male' ? 'M' : 'F'})</th>
                            <th className="p-2 md:p-3">Status</th>
                        </tr>
                    </thead>
                    <tbody className="font-mono">
                        <tr className="border-b border-gray-300">
                            <td className="p-2 md:p-3 font-bold">Total Testosterone</td>
                            <td className="p-2 md:p-3">{analysis.biomarkers.testosterone} ng/dL</td>
                            <td className="p-2 md:p-3 text-gray-500 hidden md:table-cell">{rangeT}</td>
                            <td className="p-2 md:p-3">
                                <span className={`px-2 py-1 text-[10px] md:text-xs font-bold rounded-sm ${tStatus.color}`}>
                                    {tStatus.label}
                                </span>
                            </td>
                        </tr>
                        <tr className="border-b border-gray-300">
                            <td className="p-2 md:p-3 font-bold">Free Testosterone</td>
                            <td className="p-2 md:p-3">{analysis.biomarkers.freeTestosterone} pg/mL</td>
                            <td className="p-2 md:p-3 text-gray-500 hidden md:table-cell">{rangeFreeT}</td>
                            <td className="p-2 md:p-3">
                                 <span className={`px-2 py-1 text-[10px] md:text-xs font-bold rounded-sm ${freeTStatus.color}`}>
                                    {freeTStatus.label}
                                </span>
                            </td>
                        </tr>
                        <tr className="border-b border-gray-300">
                            <td className="p-2 md:p-3 font-bold">Cortisol</td>
                            <td className="p-2 md:p-3 uppercase">{analysis.biomarkers.cortisol}</td>
                            <td className="p-2 md:p-3 text-gray-500 hidden md:table-cell">Optimal</td>
                            <td className="p-2 md:p-3">
                                 <span className={`px-2 py-1 text-[10px] md:text-xs font-bold rounded-sm ${analysis.biomarkers.cortisol === 'High' || analysis.biomarkers.cortisol === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                                    {analysis.biomarkers.cortisol === 'High' ? 'HIGH' : 'NORMAL'}
                                </span>
                            </td>
                        </tr>
                         <tr className="border-b border-gray-300">
                            <td className="p-2 md:p-3 font-bold">Metabolic Age</td>
                            <td className="p-2 md:p-3">{analysis.biomarkers.metabolicAge} Yrs</td>
                            <td className="p-2 md:p-3 text-gray-500 hidden md:table-cell">&lt; {profile.age} Yrs</td>
                            <td className="p-2 md:p-3">
                                {analysis.biomarkers.metabolicAge > profile.age ? 'AGING' : 'OPTIMAL'}
                            </td>
                        </tr>
                    </tbody>
                </table>
                <p className="text-[9px] md:text-[10px] text-gray-500 mt-2">* Note: Values are algorithmic estimates based on lifestyle inputs.</p>
            </div>

            {/* The Generative Report */}
            <div className="prose prose-sm max-w-none font-serif text-gray-800 leading-relaxed border-t-2 border-black pt-6">
                <div className="flex items-center gap-2 mb-4 text-red-700 font-bold uppercase text-xs tracking-widest border border-red-700 inline-block px-2 py-1">
                    <TriangleAlert size={12} /> Analysis & Interpretation
                </div>
                
                {/* Render Markdown-like content safely */}
                {analysis.technicalReport ? (
                    <div className="whitespace-pre-wrap space-y-4 text-sm md:text-base">
                        {analysis.technicalReport.replace(/##/g, '').split('\n').map((line, i) => {
                             if (line.trim().length === 0) return <br key={i}/>;
                             if (line === line.toUpperCase() && line.length > 5) return <h4 key={i} className="font-bold text-black uppercase mt-4 mb-2">{line}</h4>;
                             return <p key={i}>{line}</p>;
                        })}
                    </div>
                ) : (
                    <p>Report generation pending...</p>
                )}
            </div>

            {/* Footer */}
            <div className="mt-12 md:absolute md:bottom-12 md:left-12 md:right-12 border-t border-gray-300 pt-4 flex justify-between items-center text-[10px] text-gray-400 font-mono uppercase">
                <p>System Generated: Primal OS v1.2</p>
                <p>Page 1 of 1</p>
            </div>

        </div>
      </div>
    </div>
  );
};

export default BioReport;
