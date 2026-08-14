import React from 'react';

interface LogoProps {
  size?: number;
  className?: string;
}

export const LogoIcon: React.FC<LogoProps> = ({ size = 32, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 transition-transform duration-300 hover:scale-105 ${className}`}
    >
      <defs>
        {/* Glow Filters */}
        <filter id="cb-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="cb-intense-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Main Neon Gradients */}
        <linearGradient id="cb-grad-cloud" x1="10" y1="15" x2="90" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="45%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>

        <linearGradient id="cb-grad-glow" x1="20" y1="20" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.4" />
          <stop offset="60%" stopColor="#00f2fe" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
        </linearGradient>

        <linearGradient id="cb-grad-visor" x1="30" y1="40" x2="70" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0a0f1d" />
          <stop offset="100%" stopColor="#061226" />
        </linearGradient>

        <linearGradient id="cb-grad-eyes" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00f2fe" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
      </defs>

      {/* Cloud Ambient Backdrop Glow */}
      <path
        d="M26 68 C16 68 10 57 14 47 C17 38 25 35 33 34 C36 22 49 17 62 21 C71 24 77 32 79 40 C88 41 93 49 91 58 C89 67 82 68 74 68 Z"
        fill="url(#cb-grad-glow)"
        filter="url(#cb-intense-glow)"
      />

      {/* Top Antenna / Signal Transmitter */}
      <path d="M50 22 L50 14" stroke="url(#cb-grad-cloud)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="11" r="3.5" fill="#00f2fe" filter="url(#cb-glow)" />
      <path d="M42 9 A 10 10 0 0 1 58 9" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />

      {/* Main Cloud Outer Contour */}
      <path
        d="M26 68 C16 68 10 57 14 47 C17 38 25 35 33 34 C36 22 49 17 62 21 C71 24 77 32 79 40 C88 41 93 49 91 58 C89 67 82 68 74 68 Z"
        fill="#0b1120"
        stroke="url(#cb-grad-cloud)"
        strokeWidth="3.2"
        strokeLinejoin="round"
        filter="url(#cb-glow)"
      />

      {/* Bot Ear Modules / Side Bolts */}
      <rect x="22" y="47" width="5" height="12" rx="2.5" fill="#00f2fe" opacity="0.9" filter="url(#cb-glow)" />
      <rect x="73" y="47" width="5" height="12" rx="2.5" fill="#00f2fe" opacity="0.9" filter="url(#cb-glow)" />

      {/* Bot Screen Visor */}
      <rect
        x="29"
        y="42"
        width="42"
        height="22"
        rx="7"
        fill="url(#cb-grad-visor)"
        stroke="url(#cb-grad-cloud)"
        strokeWidth="1.8"
      />

      {/* Bot Eyes (Expressive Glowing Cyan/Emerald LED Capsules) */}
      <rect x="36" y="48" width="8" height="9" rx="3" fill="url(#cb-grad-eyes)" filter="url(#cb-glow)" />
      <rect x="56" y="48" width="8" height="9" rx="3" fill="url(#cb-grad-eyes)" filter="url(#cb-glow)" />

      {/* Eye Specular Highlights */}
      <circle cx="38" cy="50.5" r="1.2" fill="#ffffff" />
      <circle cx="58" cy="50.5" r="1.2" fill="#ffffff" />

      {/* Smile / Voice Wave Indicator */}
      <path d="M46 58 Q50 61 54 58" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" opacity="0.9" />

      {/* Cloud Server / Hosting Connection Pulse Line at the bottom */}
      <path d="M38 76 Q50 82 62 76" stroke="url(#cb-grad-cloud)" strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />
      <circle cx="50" cy="85" r="2.5" fill="#00f2fe" filter="url(#cb-glow)" />
      <circle cx="39" cy="83" r="1.5" fill="#34d399" opacity="0.8" />
      <circle cx="61" cy="83" r="1.5" fill="#34d399" opacity="0.8" />
    </svg>
  );
};

export const LogoFull: React.FC<LogoProps & { showSub?: boolean; vertical?: boolean }> = ({ 
  size = 32, 
  showSub = false,
  vertical = false,
  className = ''
}) => {
  if (vertical) {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <LogoIcon size={size * 1.3} />
        <div className="mt-2">
          <h1 className="text-2xl font-black text-white tracking-wider uppercase leading-none font-sans">
            CLOUD<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-[#00f2fe]">BOT</span>
          </h1>
          {showSub && (
            <p className="text-[10px] text-zinc-400 tracking-widest uppercase mt-1 font-mono">
              24/7 Cloud Hosting
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <LogoIcon size={size} />
      <div className="flex flex-col">
        <h1 className="text-xl font-black text-white tracking-wider uppercase leading-none font-sans">
          CLOUD<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-[#00f2fe]">BOT</span>
        </h1>
        {showSub && (
          <p className="text-[9.5px] text-zinc-400 tracking-widest uppercase mt-1 font-mono">
            24/7 Cloud Hosting
          </p>
        )}
      </div>
    </div>
  );
};



