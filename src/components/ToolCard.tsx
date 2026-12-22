import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import type { ToolDefinition } from '../tools/toolsCatalog';
import { useSavedTools } from '../hooks/useSavedTools';
import { ToolIcon } from './ToolIcon';

export { ToolIcon };

interface ToolCardProps {
  tool: ToolDefinition;
  compact?: boolean;
}

const ACCENT_MAP: Record<string, string> = {
  temperature: 'from-[#F472B6] to-[#8B5CF6]',
  carbon: 'from-[#34D399] to-[#059669]',
  energy: 'from-[#FACC15] to-[#F97316]',
  water: 'from-[#38BDF8] to-[#2563EB]',
  'weather-calculators': 'from-[#22D3EE] to-[#6366F1]',
};

export function ToolCard({ tool, compact = false }: ToolCardProps) {
  const { isSaved, toggleSaved } = useSavedTools();
  const saved = isSaved(tool.slug);
  const gradient = ACCENT_MAP[tool.category] || ACCENT_MAP['weather-calculators'];

  return (
    <article className="group relative flex flex-col h-full p-5 rounded-3xl bg-white/92 dark:bg-[#101B5C]/75 backdrop-blur-md border border-[#CBD5E1]/85 dark:border-[#38BDF8]/25 hover:border-[#2563EB] dark:hover:border-[#00E5FF]/65 shadow-[0_8px_24px_rgba(8,14,59,0.06)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.42)] hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-start justify-between gap-3 mb-3.5">
        <Link
          to={tool.path}
          tabIndex={-1}
          aria-hidden="true"
          className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white shadow-md shrink-0 group-hover:scale-105 transition-transform`}
        >
          <ToolIcon name={tool.icon} className="w-6 h-6" />
        </Link>

        <div className="flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-[#EEF2FF] dark:bg-[#080E3B]/75 text-[#2563EB] dark:text-[#00E5FF] border border-[#CBD5E1]/70 dark:border-[#38BDF8]/25">
            {tool.dataNature === 'Live Meteorological API'
              ? 'Live'
              : tool.dataNature === 'Historical Observed Dataset'
                ? 'Archive'
                : 'Calc'}
          </span>
          <button
            type="button"
            onClick={() => toggleSaved(tool.slug)}
            aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
              saved
                ? 'bg-rose-500/18 border-rose-400/70 text-rose-500 dark:text-rose-400'
                : 'bg-[#F8FAFC] dark:bg-[#080E3B]/60 border-[#CBD5E1] dark:border-white/15 text-[#64748B] dark:text-[#94A3B8] hover:text-rose-500 dark:hover:text-rose-400'
            }`}
          >
            <Heart className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <h3 className="font-display text-[16px] font-bold leading-snug text-[#0F172A] dark:text-[#F8FAFF] mb-1.5">
        <Link to={tool.path} className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">
          {tool.name}
        </Link>
      </h3>

      <p className={`text-[13px] leading-relaxed text-[#475569] dark:text-[#CBD5E1]/85 ${compact ? 'line-clamp-2' : 'line-clamp-3'} mb-4`}>
        {tool.summary}
      </p>

      <div className="mt-auto flex items-center justify-between pt-3 border-t border-[#CBD5E1]/55 dark:border-[#38BDF8]/15">
        <span className="text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8] truncate pr-2">
          {tool.categoryLabel}
        </span>
        <Link
          to={tool.path}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] dark:text-[#FACC15] hover:underline shrink-0"
        >
          <span>Open</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </article>
  );
}
