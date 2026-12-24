import React from 'react';
import {
  Activity,
  ArrowUpRight,
  Baby,
  Briefcase,
  Building2,
  Calculator,
  CloudSun,
  Code2,
  Cpu,
  FileText,
  Gauge,
  Globe2,
  GraduationCap,
  Heart,
  Home,
  Languages,
  Music,
  Package,
  Plane,
  PlaySquare,
  Printer,
  Share2,
  Shirt,
  Sprout,
  Sun,
  TrendingUp,
  Users,
  Video,
  type LucideProps,
} from 'lucide-react';
import { PARENT_NETWORK, RAJTOOLBOX_NETWORK } from '../data/network';

const NETWORK_ICONS: Record<string, React.ComponentType<LucideProps>> = {
  Activity,
  Baby,
  Briefcase,
  Building2,
  Calculator,
  CloudSun,
  Code2,
  Cpu,
  FileText,
  Gauge,
  GraduationCap,
  Heart,
  Home,
  Languages,
  Music,
  Package,
  Plane,
  PlaySquare,
  Printer,
  Share2,
  Shirt,
  Sprout,
  Sun,
  TrendingUp,
  Users,
  Video,
};

interface NetworkSectionProps {
  compactHeading?: boolean;
}

export function NetworkSection({ compactHeading = false }: NetworkSectionProps) {
  return (
    <section
      aria-labelledby="rajtoolbox-network-heading"
      className="space-y-6 rounded-[2rem] p-5 sm:p-8 bg-white/88 dark:bg-[#0D164E]/80 backdrop-blur-md border border-[#CBD5E1] dark:border-[#38BDF8]/25 shadow-xl"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF2FF] dark:bg-[#101B5C] border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-[11px] font-extrabold uppercase tracking-wider text-[#2563EB] dark:text-[#00E5FF]">
            <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>RajToolBox Network · 26 Websites</span>
          </div>
          <h2
            id="rajtoolbox-network-heading"
            className={`font-display font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFF] ${
              compactHeading ? 'text-2xl sm:text-3xl' : 'text-2xl sm:text-3xl lg:text-4xl'
            }`}
          >
            Explore the RajToolBox Network
          </h2>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
            RajClimateBox is part of the wider{' '}
            <a
              href={PARENT_NETWORK.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#2563EB] dark:text-[#FACC15] hover:underline"
            >
              RajToolBox Network
            </a>
            , founded by {PARENT_NETWORK.founder} ({PARENT_NETWORK.qualification}) — a family of 26 specialized online utility platforms.
          </p>
        </div>

        <a
          href={PARENT_NETWORK.url}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold text-white bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] hover:brightness-110 shadow-md transition shrink-0"
        >
          <span>Visit RajToolBox.com Hub</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
        {RAJTOOLBOX_NETWORK.map((site) => {
          const Icon = NETWORK_ICONS[site.icon] || Globe2;

          const cardInner = (
            <>
              <div className="flex items-start justify-between gap-2.5">
                <span
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    site.isCurrent
                      ? 'bg-gradient-to-br from-[#00E5FF] via-[#2563EB] to-[#8B5CF6] text-white shadow'
                      : 'bg-[#EEF2FF] dark:bg-[#080E3B] border border-[#CBD5E1]/70 dark:border-[#38BDF8]/25 text-[#2563EB] dark:text-[#00E5FF]'
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  {site.isCurrent && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-[#FACC15] text-[#080E3B]">
                      Current
                    </span>
                  )}
                  {!site.url && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-400/35">
                      Pending
                    </span>
                  )}
                  {site.url && (
                    <ArrowUpRight className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] group-hover:text-[#2563EB] dark:group-hover:text-[#00E5FF] transition-colors" aria-hidden="true" />
                  )}
                </div>
              </div>

              <div className="mt-3 space-y-1 flex-1 min-w-0">
                <h3 className="font-display text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFF] truncate">
                  {site.name}
                </h3>
                <p className="text-[11px] font-bold text-[#2563EB] dark:text-[#00E5FF]">
                  {site.category}
                </p>
                <p className="text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]/85 line-clamp-2">
                  {site.description}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#CBD5E1]/50 dark:border-[#38BDF8]/15 text-[10.5px] font-data text-[#64748B] dark:text-[#94A3B8] truncate">
                {site.url ? site.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : site.note || 'URL pending verification'}
              </div>
            </>
          );

          if (site.isCurrent) {
            return (
              <div
                key={site.id}
                className="flex flex-col h-full p-4 rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-[#E0E7FF] dark:from-[#101B5C] dark:to-[#1E1458] border-2 border-[#2563EB] dark:border-[#00E5FF]/70 shadow-md"
              >
                {cardInner}
              </div>
            );
          }

          if (!site.url) {
            return (
              <div
                key={site.id}
                className="flex flex-col h-full p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#080E3B]/55 border border-dashed border-[#CBD5E1] dark:border-[#38BDF8]/25 opacity-90"
              >
                {cardInner}
              </div>
            );
          }

          return (
            <a
              key={site.id}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col h-full p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#080E3B]/65 border border-[#CBD5E1] dark:border-[#38BDF8]/20 hover:border-[#2563EB] dark:hover:border-[#00E5FF]/65 hover:-translate-y-0.5 hover:shadow-lg transition-all"
            >
              {cardInner}
            </a>
          );
        })}
      </div>
    </section>
  );
}
