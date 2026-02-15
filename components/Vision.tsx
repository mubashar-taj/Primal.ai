import React from 'react';
import { Target, Brain, Shield, Zap, Lock, Code, Dna, TrendingUp } from 'lucide-react';

const VisionCard = ({ icon: Icon, title, content }: { icon: any, title: string, content: string | React.ReactNode }) => (
  <div className="bg-primal-gray border border-primal-light p-6 rounded-lg hover:border-primal-red transition-colors duration-300">
    <div className="flex items-center gap-4 mb-4">
      <div className="p-2 bg-primal-black rounded border border-primal-light text-primal-red">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-bold font-mono text-white">{title}</h3>
    </div>
    <div className="text-gray-400 leading-relaxed text-sm">
      {content}
    </div>
  </div>
);

const Vision: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in pb-20">
      <div className="border-b border-primal-light pb-6">
        <h2 className="text-3xl font-bold text-white mb-2 uppercase tracking-widest font-mono">System Logic & Architecture</h2>
        <p className="text-primal-red font-mono text-sm">RESTRICTED ACCESS // V1.2 SPECIFICATION</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <VisionCard 
          icon={Dna}
          title="1. Biological Estimation Engine"
          content="We utilize a multi-variable inference model (Gemini 3 Flash) to map user lifestyle inputs (sleep depth, diet quality, stress load) against endocrinological baselines. This provides an estimated 'Testosterone Load' and 'Cortisol Toxicity' score without invasive bloodwork, acting as a proxy for biological health."
        />

        <VisionCard 
          icon={TrendingUp}
          title="2. Predictive Trajectory"
          content="The system calculates two futures: 'Current Path' (Entropy) vs. 'Optimized Path' (Negentropy). We visualize the compounding effect of daily discipline over a 30-day window. This visualizes the 'Cost of Inaction' to the user."
        />

        <VisionCard 
          icon={Brain}
          title="3. Motivation Engine"
          content={
            <ul className="list-disc pl-4 space-y-2">
              <li><strong className="text-white">Dopamine Baseline:</strong> We track likely dopamine sensitivity based on user-reported 'weaknesses' (porn, sugar). The AI coach adjusts difficulty to reset this baseline.</li>
              <li><strong className="text-white">Loss Aversion:</strong> The prediction graph shows a literal decline in performance if habits are not maintained.</li>
            </ul>
          }
        />

        <VisionCard 
          icon={Shield}
          title="4. Identity Anchoring"
          content="The user operates under a chosen Archetype (e.g., Warlord, Monk). The system logic filters all advice through this persona. A 'Warlord' receives aggression-based feedback; a 'Monk' receives stoic/focus-based feedback."
        />

        <VisionCard 
          icon={Code}
          title="5. Technical Execution"
          content={
            <div className="space-y-2 font-mono text-xs text-gray-400">
              <p>[Inference] Gemini 3 processes raw user JSON -> outputs estimated T-levels & metabolic age.</p>
              <p>[Visualization] Recharts renders dynamic 'Area Charts' to show the gap between potential and reality.</p>
              <p>[Feedback] Real-time loop between Protocol completion and predicted score updates.</p>
            </div>
          }
        />
        
        <VisionCard 
          icon={Zap}
          title="6. 30-Day Campaign"
          content="We frame the user experience not as 'usage' but as a 'Campaign'. Every 30 days is a reset of the cycle, allowing for periodization of habits (e.g., Bulking phase vs. Fasting phase)."
        />
      </div>
    </div>
  );
};

export default Vision;