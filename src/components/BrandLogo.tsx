import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({ size = 'md', showTagline = false, className = '' }: BrandLogoProps) {
  const iconClass =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11 sm:w-12 sm:h-12';
  const wordmarkClass =
    size === 'sm'
      ? 'text-[17px]'
      : size === 'lg'
        ? 'text-[26px] sm:text-[30px]'
        : 'text-[19px] sm:text-[23px]';

  return (
    <div className={`inline-flex items-center gap-2.5 min-w-0 select-none ${className}`}>
      {/* 3D Weather Emblem: Glowing Sun + Cloud + Lightning Bolt */}
      <span className={`${iconClass} relative shrink-0 inline-flex items-center justify-center`}>
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full drop-shadow-[0_4px_12px_rgba(0,229,255,0.45)]" aria-hidden="true">
          <defs>
            <radialGradient id="rc-sun-grad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="55%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#F97316" />
            </radialGradient>
            <linearGradient id="rc-cloud-grad" x1="12" y1="22" x2="54" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
            <linearGradient id="rc-bolt-grad" x1="28" y1="36" x2="40" y2="59" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          {/* Sun Rays */}
          <g stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" opacity="0.9">
            <line x1="26" y1="7" x2="26" y2="11" />
            <line x1="13" y1="12" x2="16" y2="15" />
            <line x1="39" y1="12" x2="36" y2="15" />
            <line x1="8" y1="24" x2="12" y2="24" />
          </g>
          {/* Glowing Sun Sphere */}
          <circle cx="26" cy="24" r="10.5" fill="url(#rc-sun-grad)" />
          {/* 3D Cloud Body */}
          <path
            d="M19 46h28c6.2 0 11-4.5 11-10.2 0-5.2-3.9-9.5-9-10.1C47.2 19.6 41.7 15.5 35.3 15.5c-7 0-12.8 5-13.9 11.7-5.1.7-9 5-9 10.3C12.4 42.3 15.4 46 19 46Z"
            fill="url(#rc-cloud-grad)"
          />
          <path
            d="M21 44.5h25.5c5.2 0 9.4-3.7 9.4-8.4 0-1.1-.2-2.2-.7-3.2-1.8 4.4-6.1 7.6-11.2 7.6H20.5c-3.1 0-5.8-1.4-7.6-3.7 1 4.4 4.3 7.7 8.1 7.7Z"
            fill="#0284C7"
            opacity="0.28"
          />
          {/* Lightning Bolt */}
          <path
            d="M35.5 35.5L26 48.2h6.8l-1.9 9.8 11.1-13.5h-6.8l2.5-9Z"
            fill="url(#rc-bolt-grad)"
            stroke="#FFFBEB"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Subtle Cyan Raindrop */}
          <path d="M19.5 49.5c-.8 1.4-2.2 3.1-2.2 4.3a2.2 2.2 0 1 0 4.4 0c0-1.2-1.4-2.9-2.2-4.3Z" fill="#00E5FF" />
        </svg>
      </span>

      <div className="min-w-0 leading-none">
        <span
          className={`font-display font-extrabold tracking-tight block truncate ${wordmarkClass}`}
        >
          <span className="text-[#0F172A] dark:text-[#F8FAFF]">Raj</span>
          <span className="text-[#0EA5E9] dark:text-[#38BDF8]">Climate</span>
          <span className="bg-gradient-to-r from-[#FACC15] to-[#F59E0B] bg-clip-text text-transparent">
            Box
          </span>
        </span>
        {showTagline && (
          <span className="hidden sm:block mt-1 text-[9.5px] font-bold tracking-[0.14em] uppercase text-[#475569] dark:text-[#C7D2FE]/85 truncate">
            Weather • Climate • AQI • Environment Tools
          </span>
        )}
      </div>
    </div>
  );
}
