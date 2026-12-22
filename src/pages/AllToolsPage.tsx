import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { TOOLS_CATALOG, type ToolDefinition } from '../tools/toolsCatalog';
import { DISPLAY_CATEGORIES, getToolsForDisplayCategory } from '../data/displayCategories';
import { COUNTRIES_CATALOG } from '../data/countries';
import { ToolOrbCard } from '../components/ToolOrbCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const initialCat = searchParams.get('category') ?? 'all';

  const [query, setQuery] = useState(initialQuery);
  const [categorySlug, setCategorySlug] = useState(initialCat);
  const [toolType, setToolType] = useState('all');
  const [countrySlug, setCountrySlug] = useState('all');
  const [sortBy, setSortBy] = useState<'relevance' | 'az'>('relevance');

  useSeo({
    title: `All ${TOOLS_CATALOG.length} Weather, Climate, AQI & Eco Tools | RajClimateBox`,
    description: `Browse and filter all ${TOOLS_CATALOG.length} free weather, forecast, air quality (AQI), temperature, carbon, solar, water, and climate tools on RajClimateBox.`,
    canonicalPath: '/all-tools',
    jsonLd: buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: `All ${TOOLS_CATALOG.length} Tools`, path: '/all-tools' },
    ]),
  });

  const filteredTools = useMemo(() => {
    let list: ToolDefinition[] =
      categorySlug === 'all' ? [...TOOLS_CATALOG] : getToolsForDisplayCategory(categorySlug);

    if (toolType !== 'all') {
      list = list.filter((t) => {
        if (toolType === 'live') return t.dataNature === 'Live Meteorological API';
        if (toolType === 'archive') return t.dataNature === 'Historical Observed Dataset';
        if (toolType === 'formula') return t.dataNature === 'Exact Scientific Formula';
        return t.dataNature === 'Environmental Estimate Model';
      });
    }

    if (countrySlug !== 'all') {
      const c = COUNTRIES_CATALOG.find((item) => item.slug === countrySlug);
      if (c) {
        list = list.filter(
          (t) =>
            c.recommendedToolSlugs.includes(t.slug) ||
            (t.countryTags && t.countryTags.includes(countrySlug))
        );
      }
    }

    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.shortTitle.toLowerCase().includes(q) ||
          t.summary.toLowerCase().includes(q) ||
          t.categoryLabel.toLowerCase().includes(q) ||
          t.keywords.some((k) => k.toLowerCase().includes(q))
      );
    }

    if (sortBy === 'az') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [query, categorySlug, toolType, countrySlug, sortBy]);

  const clearAll = () => {
    setQuery('');
    setCategorySlug('all');
    setToolType('all');
    setCountrySlug('all');
    setSortBy('relevance');
    setSearchParams({});
  };

  const hasFilters =
    query.trim().length > 0 ||
    categorySlug !== 'all' ||
    toolType !== 'all' ||
    countrySlug !== 'all' ||
    sortBy !== 'relevance';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: `All ${TOOLS_CATALOG.length} Tools` }]} />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#FACC15] text-[#080E3B] shadow">
          {TOOLS_CATALOG.length} Working Tools
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFF]">
          Complete Climate &amp; Weather <span className="text-[#2563EB] dark:text-[#00E5FF]">Toolkit</span>
        </h1>
        <p className="text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]">
          Filter across 15 specialized categories, live APIs, historical archives, exact formulas, and 10 international hubs.
        </p>
      </div>

      {/* Search & Multi-Filter Control Panel */}
      <div className="rounded-3xl p-4 sm:p-5 bg-white/92 dark:bg-[#101B5C]/80 backdrop-blur-md border border-[#CBD5E1] dark:border-[#38BDF8]/30 shadow-xl space-y-4">
        <div className="flex items-center gap-3 px-4 py-3 rounded-full bg-[#F8FAFC] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/30">
          <Search className="w-5 h-5 text-[#2563EB] dark:text-[#00E5FF] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search weather tools, AQI, forecasts, temperature, carbon, solar..."
            aria-label="Search all tools"
            className="flex-1 bg-transparent text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] focus:outline-none"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="cursor-pointer">
              <X className="w-4 h-4 text-[#64748B]" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <select
            value={categorySlug}
            onChange={(e) => setCategorySlug(e.target.value)}
            aria-label="Filter by category"
            className="px-3.5 py-2.5 rounded-xl text-xs font-bold bg-[#F8FAFC] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-[#0F172A] dark:text-white"
          >
            <option value="all">All 15 Categories</option>
            {DISPLAY_CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>

          <select
            value={toolType}
            onChange={(e) => setToolType(e.target.value)}
            aria-label="Filter by tool type"
            className="px-3.5 py-2.5 rounded-xl text-xs font-bold bg-[#F8FAFC] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-[#0F172A] dark:text-white"
          >
            <option value="all">All Tool Types</option>
            <option value="live">Live Meteorological API</option>
            <option value="archive">Historical Dataset</option>
            <option value="formula">Exact Formula / Converter</option>
            <option value="estimate">Environmental Estimator</option>
          </select>

          <select
            value={countrySlug}
            onChange={(e) => setCountrySlug(e.target.value)}
            aria-label="Filter by country"
            className="px-3.5 py-2.5 rounded-xl text-xs font-bold bg-[#F8FAFC] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-[#0F172A] dark:text-white"
          >
            <option value="all">Global (All 10 Countries)</option>
            {COUNTRIES_CATALOG.map((c) => (
              <option key={c.slug} value={c.slug}>{c.flag} {c.name}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'relevance' | 'az')}
            aria-label="Sort tools"
            className="px-3.5 py-2.5 rounded-xl text-xs font-bold bg-[#F8FAFC] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-[#0F172A] dark:text-white"
          >
            <option value="relevance">Sort: Relevance</option>
            <option value="az">Sort: A–Z</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
          <span className="inline-flex items-center gap-1.5 font-bold text-[#0F172A] dark:text-white">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#00E5FF]" />
            Showing {filteredTools.length} of {TOOLS_CATALOG.length} tools
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="font-bold text-[#2563EB] dark:text-[#FACC15] hover:underline cursor-pointer"
            >
              Clear All Filters
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filteredTools.length === 0 ? (
        <div className="rounded-3xl p-12 text-center bg-white/88 dark:bg-[#101B5C]/70 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-3">
          <p className="font-display text-xl font-bold text-[#0F172A] dark:text-white">
            No tools matched your search
          </p>
          <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
            Try clearing your filters or searching for Live Weather, AQI, Forecast, Solar, or Temperature.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="px-5 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] cursor-pointer"
          >
            Show All {TOOLS_CATALOG.length} Tools
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredTools.map((tool) => (
            <ToolOrbCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
