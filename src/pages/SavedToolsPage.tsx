import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Trash2 } from 'lucide-react';
import { useSavedTools } from '../hooks/useSavedTools';
import { TOOLS_CATALOG } from '../tools/toolsCatalog';
import { ToolOrbCard } from '../components/ToolOrbCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSeo } from '../hooks/useSeo';

export function SavedToolsPage() {
  const { savedSlugs, clearSaved } = useSavedTools();

  useSeo({
    title: 'Saved Tools | RajClimateBox',
    description: 'Access your bookmarked weather, forecast, air quality, climate, and environmental calculators stored privately in your browser.',
    canonicalPath: '/saved',
    noindex: true,
  });

  const savedTools = savedSlugs
    .map((slug) => TOOLS_CATALOG.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Saved Tools' }]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/40 text-rose-500 dark:text-rose-400 text-xs font-bold">
            <Bookmark className="w-3.5 h-3.5" />
            <span>Private Browser Bookmarks</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
            Your Saved Tools ({savedTools.length})
          </h1>
          <p className="text-sm text-[#475569] dark:text-[#CBD5E1]">
            Bookmarks are stored locally on this device — no login or account required.
          </p>
        </div>

        {savedTools.length > 0 && (
          <button
            type="button"
            onClick={clearSaved}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold text-rose-600 dark:text-rose-300 bg-rose-500/10 border border-rose-400/35 hover:bg-rose-500/20 transition cursor-pointer shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All Saved</span>
          </button>
        )}
      </div>

      {savedTools.length === 0 ? (
        <div className="rounded-3xl p-12 text-center bg-white/88 dark:bg-[#101B5C]/70 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-4">
          <span className="mx-auto w-16 h-16 rounded-full bg-[#EEF2FF] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/30 flex items-center justify-center text-[#2563EB] dark:text-[#00E5FF]">
            <Bookmark className="w-7 h-7" />
          </span>
          <h2 className="font-display text-xl font-bold text-[#0F172A] dark:text-white">
            No saved tools yet
          </h2>
          <p className="text-sm text-[#64748B] dark:text-[#CBD5E1] max-w-md mx-auto">
            Tap the heart icon on any weather, forecast, AQI, or climate calculator card to keep quick shortcuts here.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/all-tools"
              className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] shadow-md"
            >
              Browse All {TOOLS_CATALOG.length} Tools
            </Link>
            <Link
              to="/categories"
              className="px-6 py-2.5 rounded-full text-xs font-bold text-[#0F172A] dark:text-white bg-white dark:bg-white/10 border border-[#CBD5E1] dark:border-white/20"
            >
              Explore 15 Categories
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {savedTools.map((tool) => (
            <ToolOrbCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
