import React from 'react';

interface PrimalLogoProps {
  className?: string;
  size?: number;
  animated?: boolean;
}

const PrimalLogo: React.FC<PrimalLogoProps> = ({ className = "", size = 40, animated = false }) => {
  return (
    <div 
      className={`relative flex items-center justify-center ${className}`} 
      style={{ width: size, height: size }}
    >
      <svg 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full text-primal-red ${animated ? 'animate-pulse-slow' : ''}`}
      >
        {/* Glow Filter */}
        <defs>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* The "Blade" (Vertical Spine) */}
        <path 
          d="M 25 10 L 45 10 L 45 85 L 35 95 L 25 95 L 25 10 Z" 
          fill="currentColor" 
        />
        
        {/* The "Shield" (The Loop of the P) */}
        <path 
          d="M 52 10 L 80 10 L 95 25 L 95 45 L 80 60 L 52 60 L 52 10 Z" 
          fill="currentColor" 
        />
        
        {/* The "Cut" (Tactical detail) */}
        <path 
          d="M 52 68 L 65 68 L 65 75 L 52 75 Z" 
          fill="currentColor" 
          className="opacity-60"
        />

        {/* Glow Layer (Duplicate for bloom effect) */}
        <g className="opacity-40" filter="url(#glow)">
             <path d="M 25 10 L 45 10 L 45 85 L 35 95 L 25 95 L 25 10 Z" fill="currentColor" />
             <path d="M 52 10 L 80 10 L 95 25 L 95 45 L 80 60 L 52 60 L 52 10 Z" fill="currentColor" />
        </g>
      </svg>
    </div>
  );
};

export default PrimalLogo;