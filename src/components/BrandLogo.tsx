import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={compact ? 32 : 36}
        height={compact ? 32 : 36}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="rcbLogoGlobe" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#087F8C" />
            <stop offset="55%" stopColor="#12A6A6" />
            <stop offset="100%" stopColor="#65C7A5" />
          </linearGradient>
          <linearGradient id="rcbLogoSun" x1="38" y1="10" x2="54" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5C76B" />
            <stop offset="100%" stopColor="#E6A83A" />
          </linearGradient>
        </defs>
        <rect
          width="64"
          height="64"
          rx="16"
          className="fill-[#172C35] dark:fill-[#102B37] stroke-[#DFEBEB] dark:stroke-[#1E3F4F]"
          strokeWidth="1.5"
        />
        <circle cx="44" cy="18" r="7" fill="url(#rcbLogoSun)" />
        <circle cx="30" cy="34" r="19" fill="url(#rcbLogoGlobe)" />
        <ellipse cx="30" cy="34" rx="9" ry="19" stroke="#F4FAFA" strokeOpacity="0.38" strokeWidth="1.5" />
        <path d="M12 34H48" stroke="#F4FAFA" strokeOpacity="0.35" strokeWidth="1.4" />
        <path
          d="M15.5 24.5C20 27 25 28 30 28C35 28 40 27 44.5 24.5"
          stroke="#F4FAFA"
          strokeOpacity="0.32"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M26 42.5H47C50.3 42.5 53 39.8 53 36.5C53 33.4 50.6 30.8 47.6 30.5C46.5 26.8 43.1 24 39 24C34.2 24 30.2 27.7 30 32.5C27.2 32.9 25 35.3 25 38.2C25 40.6 25.5 42.5 26 42.5Z"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />
        <path
          d="M30 37.2L34.2 35.2L38 38L43.5 33.2L47.2 34.8"
          stroke="#087F8C"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="43.5" cy="33.2" r="2.1" fill="#F5C76B" />
      </svg>

      {!compact && (
        <span className="text-[1.125rem] font-bold tracking-tight text-[#172C35] dark:text-[#EAF5F6]">
          Raj<span className="text-[#087F8C] dark:text-[#65C7A5]">Climate</span>Box
        </span>
      )}
    </span>
  );
}
