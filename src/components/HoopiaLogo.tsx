import React from 'react';

interface HoopiaLogoProps {
  variant?: 'full' | 'horizontal' | 'icon' | 'badge';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubline?: boolean;
}

export const HoopiaLogo: React.FC<HoopiaLogoProps> = ({
  variant = 'horizontal',
  className = '',
  size = 'md',
  showSubline = false,
}) => {
  // Dimensions based on size
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    xl: 'w-20 h-20',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-5xl',
  };

  // Basketball Hoop + H Icon SVG matching the official brand identity
  const LogoIcon = () => (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${iconSizes[size]} transition-transform duration-300 hover:scale-105 filter drop-shadow-[0_2px_10px_rgba(255,104,0,0.35)]`}
    >
      <defs>
        <linearGradient id="hoopGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFA033" />
          <stop offset="50%" stopColor="#FF6800" />
          <stop offset="100%" stopColor="#E05500" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Letter H integrated with Hoop */}
      {/* Left Pillar */}
      <path
        d="M38 18 H46 V44 H38 Z"
        fill="url(#hoopGradient)"
        rx="2"
      />
      {/* Right Pillar */}
      <path
        d="M54 18 H62 V44 H54 Z"
        fill="url(#hoopGradient)"
        rx="2"
      />
      {/* Crossbar */}
      <path
        d="M42 27 H58 V33 H42 Z"
        fill="url(#hoopGradient)"
        rx="1.5"
      />

      {/* Orange Basketball Rim / Ring */}
      <ellipse
        cx="50"
        cy="40"
        rx="36"
        ry="8"
        stroke="url(#hoopGradient)"
        strokeWidth="5"
        fill="none"
      />

      {/* Net lines */}
      {/* Left chevron */}
      <path
        d="M26 44 L37 66 L50 45"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right chevron */}
      <path
        d="M74 44 L63 66 L50 45"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Center orange chevron & bottom net point */}
      <path
        d="M37 66 L50 82 L63 66"
        stroke="#FF6800"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 54 L50 64 L56 54"
        stroke="#FF6800"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  if (variant === 'icon') {
    return <LogoIcon />;
  }

  if (variant === 'badge') {
    return (
      <div className={`relative inline-flex flex-col items-center justify-center p-6 rounded-full bg-gradient-to-b from-[#18181b] to-[#09090b] border-2 border-[#FF6800] shadow-[0_0_35px_rgba(255,104,0,0.35)] ${className}`}>
        <div className="w-24 h-24 mb-1">
          <LogoIcon />
        </div>
        <div className="flex items-center tracking-wider font-extrabold text-3xl font-heading text-white">
          <span>HOOP</span>
          <span className="text-[#FF6800]">IA</span>
        </div>
        <div className="flex items-center gap-1.5 mt-1">
          <div className="h-[1px] w-4 bg-[#FF6800]" />
          <span className="text-[9px] uppercase tracking-[0.25em] font-semibold text-neutral-300">
            GESTIÓ DE CLUBS DE BÀSQUET
          </span>
          <div className="h-[1px] w-4 bg-[#FF6800]" />
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 group select-none ${className}`}>
      <LogoIcon />
      <div className="flex flex-col">
        <div className={`flex items-center font-extrabold tracking-tight font-heading leading-none ${textSizes[size]}`}>
          <span className="text-white">HOOP</span>
          <span className="text-[#FF6800] transition-colors group-hover:text-[#FFA033]">IA</span>
        </div>
        {showSubline && (
          <div className="flex items-center gap-1.5 mt-1">
            <span className="h-[1px] w-2.5 bg-[#FF6800]" />
            <span className="text-[9px] uppercase tracking-[0.2em] font-medium text-neutral-400">
              CLUBS DE BÀSQUET
            </span>
            <span className="h-[1px] w-2.5 bg-[#FF6800]" />
          </div>
        )}
      </div>
    </div>
  );
};
