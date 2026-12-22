import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import type { ToolDefinition } from '../tools/toolsCatalog';
import { useSavedTools } from '../hooks/useSavedTools';
import { ToolIcon } from './ToolIcon';

const ORB_PALETTES: Record<string, { from: string; via: string; to: string; glow: string }> = {
  temperature: { from: '#F472B6', via: '#A855F7', to: '#6366F1', glow: 'rgba(168,85,247,0.48)' },
  carbon: { from: '#34D399', via: '#10B981', to: '#047857', glow: 'rgba(16,185,129,0.48)' },
  energy: { from: '#FACC15', via: '#F59E0B', to: '#EA580C', glow: 'rgba(245,158,11,0.48)' },
  water: { from: '#38BDF8', via: '#0284C7', to: '#1D4ED8', glow: 'rgba(14,165,233,0.48)' },
  'weather-calculators': { from: '#22D3EE', via: '#2563EB', to: '#7C3AED', glow: 'rgba(0,229,255,0.48)' },
};

interface ToolOrbCardProps {
  tool: ToolDefinition;
}

export function ToolOrbCard({ tool }: ToolOrbCardProps) {
  const { isSaved, toggleSaved } = useSavedTools();
  const saved = isSaved(tool.slug);
  const palette = ORB_PALETTES[tool.category] || ORB_PALETTES['weather-calculators'];

  return (
    <article className="group relative flex flex-col items-center text-center h-full p-5 rounded-3xl bg-white/90 dark:bg-[#101B5C]/72 backdrop-blur-md border border-[#CBD5E1]/80 dark:border-[#38BDF8]/25 hover:border-[#2563EB] dark:hover:border-[#00E5FF]/65 shadow-[0_8px_28px_rgba(15,23,42,0.08)] dark:shadow-[0_10px_32px_rgba(4,7,32,0.45)] hover:-translate-y-1 transition-all duration-300">
      {/* Save/Bookmark Heart Button */}
      <button
        type="button"
        onClick={() => toggleSaved(tool.slug)}
        aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
        className={`absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
          saved
            ? 'bg-rose-500/20 border-rose-400/70 text-rose-500 dark:text-rose-400 shadow-[0_0_12px_rgba(244,63,94,0.35)]'
            : 'bg-[#F1F5F9] dark:bg-[#080E3B]/60 border-[#CBD5E1] dark:border-white/15 text-[#64748B] dark:text-[#94A3B8] hover:text-rose-500 dark:hover:text-rose-400 hover:border-rose-400/50'
        }`}
      >
        <Heart className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} />
      </button>

      {/* Circular 3D Tool Icon Orb */}
      <Link
        to={tool.path}
        tabIndex={-1}
        aria-hidden="true"
        className="relative w-20 h-20 rounded-full flex items-center justify-center mb-4 border border-white/50 group-hover:scale-105 transition-transform duration-300"
        style={{
          background: `radial-gradient(circle at 30% 24%, rgba(255,255,255,0.52) 0%, transparent 52%), radial-gradient(circle at 50% 65%, ${palette.from}, ${palette.via} 55%, ${palette.to} 100%)`,
          boxShadow: `0 0 22px ${palette.glow}, inset 0 4px 10px rgba(255,255,255,0.4)`,
        }}
      >
        <ToolIcon name={tool.icon} className="w-9 h-9 text-white drop-shadow-[0_2px_6px_rgba(8,14,59,0.55)]" />
      </Link>

      {/* Data Nature Label */}
      <span className="text-[10.5px] font-bold tracking-wide uppercase text-[#0284C7] dark:text-[#00E5FF] mb-1.5">
        {tool.dataNature === 'Live Meteorological API'
          ? 'Live API'
          : tool.dataNature === 'Historical Observed Dataset'
            ? 'Climate Archive'
            : tool.dataNature === 'Exact Scientific Formula'
              ? 'Formula'
              : 'Estimator'}
      </span>

      {/* Title */}
      <h3 className="font-display text-[15.5px] font-bold leading-snug text-[#0F172A] dark:text-[#F8FAFF] mb-2">
        <Link to={tool.path} className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">
          {tool.name}
        </Link>
      </h3>

      {/* Short Description */}
      <p className="text-[12.5px] leading-relaxed text-[#475569] dark:text-[#CBD5E1]/85 line-clamp-2 mb-4">
        {tool.summary}
      </p>

      {/* Open Tool CTA */}
      <Link
        to={tool.path}
        className="mt-auto inline-flex items-center justify-center gap-1.5 w-full py-2 px-4 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#8B5CF6] hover:from-[#0EA5E9] hover:to-[#7C3AED] shadow-[0_4px_14px_rgba(99,102,241,0.35)] transition-all"
      >
        <span>Open Tool</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </article>
  );
}
