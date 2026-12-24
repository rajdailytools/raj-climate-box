import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Search, X } from 'lucide-react';
import { CLIMATE_GUIDES, GUIDE_GROUPS, type GuideGroup } from '../data/guides';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';

export function GuidesPage() {
  const [query, setQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState<'all' | GuideGroup>('all');

  const jsonLd = useMemo(
    () =>
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/guides' },
      ]),
    []
  );

  useSeo({
    title: 'Climate, Weather & Sustainability Guides (25 Guides) | RajClimateBox',
    description:
      'Explore 25 educational guides on climate science, weather vs climate, greenhouse effect, carbon footprints, temperature scales, humidity, dew point, AQI, and sustainable living.',
    canonicalPath: '/guides',
    jsonLd,
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CLIMATE_GUIDES.filter((g) => {
      if (activeGroup !== 'all' && g.group !== activeGroup) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.group.toLowerCase().includes(q) ||
        g.keyTakeaways.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, activeGroup]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Guides' }]} />

      <header className="text-center max-w-3xl mx-auto space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#FACC15] text-[#080E3B] shadow">
          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{CLIMATE_GUIDES.length} Educational Guides</span>
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFF]">
          Climate, Weather &amp; Environmental <span className="text-[#2563EB] dark:text-[#00E5FF]">Guides</span>
        </h1>
        <p className="text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
          Clear, evidence-based explanations of climate science, atmospheric measurements, carbon footprint formulas, air quality indices, and sustainable living — linked directly to working calculators.
        </p>
      </header>

      {/* Search & Group Filter */}
      <div className="space-y-4">
        <div className="max-w-xl mx-auto flex items-center gap-3 px-4 py-3 rounded-full bg-white/95 dark:bg-[#101B5C]/85 border border-[#CBD5E1] dark:border-[#38BDF8]/35 shadow-lg">
          <Search className="w-5 h-5 text-[#2563EB] dark:text-[#00E5FF] shrink-0" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides (e.g. dew point, carbon, greenhouse, AQI)..."
            aria-label="Search climate guides"
            className="flex-1 bg-transparent text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="p-1 text-[#64748B] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setActiveGroup('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
              activeGroup === 'all'
                ? 'bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] text-white border-[#00E5FF]/60 shadow'
                : 'bg-white/90 dark:bg-[#101B5C]/75 text-[#334155] dark:text-[#E2E8F0] border-[#CBD5E1] dark:border-[#38BDF8]/25 hover:border-[#2563EB] dark:hover:border-[#00E5FF]'
            }`}
          >
            All Guides ({CLIMATE_GUIDES.length})
          </button>
          {GUIDE_GROUPS.map((group) => {
            const count = CLIMATE_GUIDES.filter((g) => g.group === group).length;
            const active = activeGroup === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setActiveGroup(group)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] text-white border-[#00E5FF]/60 shadow'
                    : 'bg-white/90 dark:bg-[#101B5C]/75 text-[#334155] dark:text-[#E2E8F0] border-[#CBD5E1] dark:border-[#38BDF8]/25 hover:border-[#2563EB] dark:hover:border-[#00E5FF]'
                }`}
              >
                {group} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Guides Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl p-10 text-center bg-white/88 dark:bg-[#101B5C]/70 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-3">
          <p className="font-display text-lg font-bold text-[#0F172A] dark:text-white">
            No guides matched “{query}”
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveGroup('all');
            }}
            className="px-5 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] cursor-pointer"
          >
            Show All {CLIMATE_GUIDES.length} Guides
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((guide) => (
            <article
              key={guide.slug}
              className="group flex flex-col h-full p-6 rounded-3xl bg-white/92 dark:bg-[#101B5C]/76 backdrop-blur-md border border-[#CBD5E1]/85 dark:border-[#38BDF8]/25 hover:border-[#2563EB] dark:hover:border-[#00E5FF]/65 shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-[#EEF2FF] dark:bg-[#080E3B] text-[#2563EB] dark:text-[#00E5FF] border border-[#CBD5E1]/70 dark:border-[#38BDF8]/25">
                  {guide.group}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  {guide.readingTime}
                </span>
              </div>

              <h2 className="font-display text-lg font-extrabold leading-snug text-[#0F172A] dark:text-[#F8FAFF] mb-2">
                <Link
                  to={guide.path}
                  className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors"
                >
                  {guide.title}
                </Link>
              </h2>

              <p className="text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]/85 line-clamp-3 mb-5">
                {guide.summary}
              </p>

              <div className="mt-auto pt-3 border-t border-[#CBD5E1]/60 dark:border-[#38BDF8]/15 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
                  Guide #{guide.id}
                </span>
                <Link
                  to={guide.path}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2563EB] dark:text-[#FACC15] hover:underline"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
