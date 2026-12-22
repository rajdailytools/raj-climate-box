import React from 'react';
import { Link } from 'react-router-dom';
import type { DisplayCategory } from '../data/displayCategories';
import { ToolIcon } from './ToolIcon';

interface CategoryOrbProps {
  category: DisplayCategory;
  toolCount: number;
  compact?: boolean;
}

export function CategoryOrb({ category, toolCount, compact = false }: CategoryOrbProps) {
  const sizeClass = compact
    ? 'w-[122px] h-[122px] sm:w-[136px] sm:h-[136px]'
    : 'w-[144px] h-[144px] sm:w-[162px] sm:h-[162px]';

  return (
    <Link
      to={category.path}
      className="group relative flex flex-col items-center justify-end shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] rounded-3xl pb-3 pt-2 px-1 transition-transform duration-300 hover:-translate-y-1.5"
    >
      {/* Glowing Spherical 3D Orb */}
      <div
        className={`relative ${sizeClass} rounded-full flex flex-col items-center justify-center p-4 text-center border border-white/45 transition-all duration-300`}
        style={{
          background: `radial-gradient(circle at 30% 22%, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.08) 32%, transparent 56%), radial-gradient(circle at 50% 62%, ${category.orbFrom}, ${category.orbVia} 54%, ${category.orbTo} 100%)`,
          boxShadow: `0 0 28px ${category.glowColor}, inset 0 6px 18px rgba(255,255,255,0.45), inset 0 -10px 22px rgba(8,14,59,0.5)`,
        }}
      >
        {/* Top glass specular reflection arc */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 w-[56%] h-[22%] rounded-full bg-white/35 blur-[2px]"
        />

        {/* Icon */}
        <span className="relative z-10 mb-1.5 flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/18 backdrop-blur-xs border border-white/30 text-white shadow-[0_6px_16px_rgba(8,14,59,0.3)] group-hover:scale-110 transition-transform duration-300">
          <ToolIcon name={category.icon} className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]" />
        </span>

        {/* Category Short Title inside orb */}
        <span className="relative z-10 font-display text-[13px] sm:text-[14.5px] font-extrabold leading-tight text-white drop-shadow-[0_2px_8px_rgba(8,14,59,0.75)] line-clamp-2 max-w-[120px]">
          {category.shortName}
        </span>

        {/* Dynamic Real Tool Count Badge */}
        <span
          className="relative z-10 mt-1.5 inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold tracking-tight text-[#080E3B] shadow-[0_3px_10px_rgba(0,0,0,0.35)] border border-white/50"
          style={{
            background: `linear-gradient(90deg, ${category.badgeColor}, #FDE047)`,
          }}
        >
          {toolCount} {toolCount === 1 ? 'Tool' : 'Tools'}
        </span>
      </div>

      {/* Illuminated Neon Pedestal Ring */}
      <div className="relative -mt-2 w-[78%] h-4 flex items-center justify-center" aria-hidden="true">
        <div
          className="w-full h-3 rounded-[100%] opacity-80 group-hover:opacity-100 transition-opacity duration-300 border border-white/40"
          style={{
            background: `radial-gradient(ellipse at center, ${category.pedestalColor}cc 0%, ${category.pedestalColor}35 58%, transparent 100%)`,
            boxShadow: `0 4px 16px ${category.glowColor}`,
          }}
        />
      </div>
    </Link>
  );
}
