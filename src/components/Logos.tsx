import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
}

// 1. Institute of Aviation Engineering and Technology (IAET) - Official Circular Emblem Style
export const IAETLogo: React.FC<LogoProps> = ({ className = "h-12 w-12", size = 48 }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={`${className} transition-transform duration-300 hover:scale-105`}
    >
      <defs>
        {/* Gradients */}
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="50%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
        <linearGradient id="blueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Background Outer Ring */}
      <circle cx="50" cy="50" r="48" fill="url(#blueGrad)" stroke="url(#goldGrad)" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="42" fill="none" stroke="url(#goldGrad)" strokeWidth="1" strokeDasharray="2,2" />

      {/* Winged Aero Design */}
      <g transform="translate(50, 48)">
        {/* Left Wing */}
        <path
          d="M -5 -5 C -25 -10 -35 5 -40 10 C -30 10 -20 5 -5 0 Z"
          fill="url(#goldGrad)"
          opacity="0.9"
        />
        <path
          d="M -5 -12 C -20 -18 -32 -8 -36 -3 C -28 -5 -18 -8 -5 -5 Z"
          fill="url(#goldGrad)"
          opacity="0.75"
        />
        
        {/* Right Wing */}
        <path
          d="M 5 -5 C 25 -10 35 5 40 10 C 30 10 20 5 5 0 Z"
          fill="url(#goldGrad)"
          opacity="0.9"
        />
        <path
          d="M 5 -12 C 20 -18 32 -8 36 -3 C 28 -5 18 -8 5 -5 Z"
          fill="url(#goldGrad)"
          opacity="0.75"
        />

        {/* Center Shield */}
        <path
          d="M -10 -15 L 10 -15 L 12 0 C 12 10 0 18 0 18 C 0 18 -12 10 -12 0 Z"
          fill="#1E40AF"
          stroke="url(#goldGrad)"
          strokeWidth="1.5"
        />

        {/* Jet Airplane Climbing Shape */}
        <path
          d="M 0 -22 L 3 -15 L 12 -8 L 3 -11 L 2 2 L 6 6 L 0 4 L -6 6 L -2 2 L -3 -11 L -12 -8 L -3 -15 Z"
          fill="url(#goldGrad)"
          filter="url(#glow)"
        />

        {/* Engineering Gear Ridges at the Base */}
        <circle cx="0" cy="5" r="4" fill="#0F172A" stroke="url(#goldGrad)" strokeWidth="1" />
      </g>

      {/* Bilingual Institute Circular Text */}
      <path id="textPathTop" d="M 12 50 A 38 38 0 0 1 88 50" fill="none" />
      <path id="textPathBottom" d="M 88 50 A 38 38 0 0 1 12 50" fill="none" />

      <text fontFamily="Inter, system-ui, sans-serif" fontSize="4.5" fontWeight="900" fill="#FBBF24" letterSpacing="0.4">
        <textPath href="#textPathTop" startOffset="50%" textAnchor="middle">
          IAET - EMBABA AIRFIELD
        </textPath>
      </text>

      <text fontFamily="Inter, Arial, sans-serif" fontSize="5" fontWeight="bold" fill="#FFFFFF">
        <textPath href="#textPathBottom" startOffset="50%" textAnchor="middle">
          معهد هندسة وتكنولوجيا الطيران
        </textPath>
      </text>
    </svg>
  );
};

// 2. Application Logo: AI HR Matcher - Sophisticated Connection Nodes and Flight Path
export const AppLogo: React.FC<LogoProps> = ({ className = "h-12 w-12", size = 48 }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={`${className} transition-all duration-300 hover:rotate-6`}
    >
      <defs>
        <linearGradient id="appGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />   {/* Royal Blue */}
          <stop offset="50%" stopColor="#8B5CF6" />  {/* Violet */}
          <stop offset="100%" stopColor="#EC4899" /> {/* Fuchsia */}
        </linearGradient>
        <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Gradient Outer Border ring */}
      <rect x="5" y="5" width="90" height="90" rx="24" fill="none" stroke="url(#appGrad)" strokeWidth="1.5" opacity="0.3" />
      <rect x="10" y="10" width="80" height="80" rx="20" fill="none" stroke="url(#appGrad)" strokeWidth="0.5" strokeDasharray="3,3" opacity="0.5" />

      {/* Connection Mesh representing Recruitment matching */}
      <g stroke="#94A3B8" strokeWidth="0.75" strokeDasharray="1,1" opacity="0.6">
        <line x1="25" y1="35" x2="50" y2="20" />
        <line x1="25" y1="35" x2="45" y2="55" />
        <line x1="75" y1="35" x2="50" y2="20" />
        <line x1="75" y1="35" x2="55" y2="55" />
        <line x1="50" y1="20" x2="50" y2="80" />
        <line x1="45" y1="55" x2="50" y2="80" />
        <line x1="55" y1="55" x2="50" y2="80" />
      </g>

      {/* AI Network Nodes */}
      <circle cx="50" cy="20" r="3" fill="#EC4899" />
      <circle cx="25" cy="35" r="4.5" fill="#3B82F6" />
      <circle cx="75" cy="35" r="4.5" fill="#3B82F6" />
      <circle cx="45" cy="55" r="3.5" fill="#8B5CF6" />
      <circle cx="55" cy="55" r="3.5" fill="#8B5CF6" />
      
      {/* Soaring Flight Path Curve */}
      <path
        d="M 20 80 Q 40 70 50 50 T 80 20"
        fill="none"
        stroke="url(#appGrad)"
        strokeWidth="3"
        strokeLinecap="round"
        filter="url(#softGlow)"
      />

      {/* Climbing Supersonic Aircraft Silhouette */}
      <g transform="translate(80, 20) rotate(-45)">
        <path
          d="M 0 -10 L 4 -2 L 14 2 L 3 3 L 2 10 L 5 13 L 0 11 L -5 13 L -2 10 L -3 3 L -14 2 L -4 -2 Z"
          fill="url(#appGrad)"
        />
      </g>

      {/* Target Radar Match Concentric Circles */}
      <circle cx="50" cy="50" r="14" fill="none" stroke="#10B981" strokeWidth="1" strokeDasharray="2,2" opacity="0.8" />
      <path d="M 50 32 L 50 40 M 50 60 L 50 68 M 32 50 L 40 50 M 60 50 L 68 50" stroke="#10B981" strokeWidth="1" opacity="0.8" />
      <circle cx="50" cy="50" r="2.5" fill="#10B981" filter="url(#softGlow)" />
    </svg>
  );
};

// 3. Combined Horizontal Branding Component (Ideal for topbars and headers)
export const CorporateBrand: React.FC<{ showSubtitle?: boolean }> = ({ showSubtitle = true }) => {
  return (
    <div className="flex items-center gap-3">
      <IAETLogo size={42} className="shrink-0" />
      <div className="h-8 w-[1.5px] bg-slate-200 dark:bg-slate-700"></div>
      <AppLogo size={36} className="shrink-0" />
      <div className="flex flex-col text-right">
        <h1 className="text-sm font-extrabold text-slate-900 dark:text-white tracking-tight leading-none">
          مساعد التوظيف بالذكاء الاصطناعي
        </h1>
        {showSubtitle && (
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold mt-1 uppercase tracking-wider">
            معهد هندسة وتكنولوجيا الطيران • IAET
          </span>
        )}
      </div>
    </div>
  );
};
