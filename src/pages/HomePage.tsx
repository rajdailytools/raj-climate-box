import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  CalendarDays,
  CheckCircle2,
  CloudSun,
  Globe2,
  Layers,
  Leaf,
  Search,
  SlidersHorizontal,
  Star,
  TrendingUp,
  Users,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import { SITE_MEDIA } from '../assets/media';
import { TOOLS_CATALOG, type ToolDefinition } from '../tools/toolsCatalog';
import { DISPLAY_CATEGORIES, getToolsForDisplayCategory } from '../data/displayCategories';
import { COUNTRIES_CATALOG } from '../data/countries';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { ResilientImage } from '../components/ResilientImage';
import { ToolIcon } from '../components/ToolIcon';
import { useSeo } from '../hooks/useSeo';

const QUICK_FEATURES = [
  { label: 'Live Weather', sub: 'Now', to: '/tools/live-weather', icon: CloudSun, glow: 'from-[#38BDF8] to-[#2563EB]' },
  { label: '7–15 Day', sub: 'Forecast', to: '/tools/15-day-weather-forecast', icon: CalendarDays, glow: 'from-[#A78BFA] to-[#7C3AED]' },
  { label: 'Air Quality', sub: '(AQI)', to: '/tools/air-quality-index-checker', icon: Leaf, glow: 'from-[#4ADE80] to-[#16A34A]' },
  { label: 'Climate', sub: 'Insights', to: '/climate-insights', icon: TrendingUp, glow: 'from-[#22D3EE] to-[#0284C7]' },
  { label: 'Weather', sub: 'Alerts', to: '/tools/weather-alert-checker', icon: Bell, glow: 'from-[#FACC15] to-[#F97316]' },
];

const FEATURED_SLUGS = [
  { slug: 'live-weather', label: 'Weather Now', accent: 'from-[#38BDF8] to-[#2563EB]' },
  { slug: 'temperature-converter', label: 'Temperature Converter', accent: 'from-[#FB7185] to-[#E11D48]' },
  { slug: 'wind-speed-converter', label: 'Wind Speed Calculator', accent: 'from-[#22D3EE] to-[#0284C7]' },
  { slug: 'air-quality-index-checker', label: 'AQI Checker', accent: 'from-[#4ADE80] to-[#16A34A]' },
  { slug: '15-day-weather-forecast', label: '15-Day Forecast', accent: 'from-[#A78BFA] to-[#6366F1]' },
];

export function HomePage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedCountry, setSelectedCountry] = useState<string>('all');
  const [selectedSort, setSelectedSort] = useState<'relevance' | 'az'>('relevance');

  useSeo({
    title: 'RajClimateBox — Weather, Climate, Air Quality & Environment Tools',
    description: `Explore ${TOOLS_CATALOG.length} free browser-based weather, 7–15 day forecast, air quality (AQI), weather alert, temperature, solar, water, and climate tools across 15 categories and 10 countries.`,
    canonicalPath: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'RajClimateBox',
      url: 'https://rajclimatebox.online/',
      description: 'Weather. Climate. Air Quality. Environment Tools. Part of RajToolBox Network.',
      founder: { '@type': 'Person', name: 'Raj Singh Sengar' },
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://rajclimatebox.online/all-tools?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
  });

  const activeFiltersCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    (selectedType !== 'all' ? 1 : 0) +
    (selectedCountry !== 'all' ? 1 : 0) +
    (selectedSort !== 'relevance' ? 1 : 0);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list: ToolDefinition[] =
      selectedCategory === 'all'
        ? [...TOOLS_CATALOG]
        : getToolsForDisplayCategory(selectedCategory);

    if (selectedType !== 'all') {
      list = list.filter((t) => {
        if (selectedType === 'live') return t.dataNature === 'Live Meteorological API';
        if (selectedType === 'archive') return t.dataNature === 'Historical Observed Dataset';
        if (selectedType === 'formula') return t.dataNature === 'Exact Scientific Formula';
        return t.dataNature === 'Environmental Estimate Model';
      });
    }

    if (selectedCountry !== 'all') {
      const country = COUNTRIES_CATALOG.find((c) => c.slug === selectedCountry);
      if (country) {
        list = list.filter(
          (t) =>
            country.recommendedToolSlugs.includes(t.slug) ||
            (t.countryTags && t.countryTags.includes(selectedCountry))
        );
      }
    }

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

    if (selectedSort === 'az') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [query, selectedCategory, selectedType, selectedCountry, selectedSort]);

  const featuredTools = FEATURED_SLUGS.map((item) => ({
    ...item,
    tool: TOOLS_CATALOG.find((t) => t.slug === item.slug),
  })).filter((item): item is { slug: string; label: string; accent: string; tool: ToolDefinition } => Boolean(item.tool));

  const showInlineResults = query.trim().length > 0 || activeFiltersCount > 0;

  const clearAllFilters = () => {
    setQuery('');
    setSelectedCategory('all');
    setSelectedType('all');
    setSelectedCountry('all');
    setSelectedSort('relevance');
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-8 space-y-8 sm:space-y-10">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden rounded-[2rem] border border-[#CBD5E1]/90 dark:border-[#38BDF8]/30 bg-gradient-to-br from-white via-[#EFF6FF] to-[#E0E7FF] dark:from-[#0E1856] dark:via-[#111E68] dark:to-[#1E1458] shadow-[0_18px_52px_rgba(8,14,59,0.12)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.58)]">
        {/* Ambient decorative glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#00E5FF]/20 dark:bg-[#00E5FF]/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-12 w-72 h-72 rounded-full bg-[#8B5CF6]/20 blur-3xl"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center p-6 sm:p-9 lg:p-11">
          <div className="lg:col-span-6 space-y-4 sm:space-y-5 z-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-[#FACC15] text-[#080E3B] shadow-[0_4px_14px_rgba(250,204,21,0.45)]">
              All-In-One
            </span>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.08] tracking-tight text-[#0F172A] dark:text-[#F8FAFF]">
              Weather, Climate &amp; Air Quality{' '}
              <span className="bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#F59E0B] dark:from-[#FACC15] dark:via-[#FDE047] dark:to-[#F59E0B] bg-clip-text text-transparent">
                Tools
              </span>
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-[#334155] dark:text-[#E2E8F0]/90 max-w-xl">
              Get real-time weather updates, 7–15 day forecasts, air quality (AQI), climate data analysis, and {TOOLS_CATALOG.length} environmental tools — all in one fast, free platform.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/all-tools"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold text-white bg-gradient-to-r from-[#F97316] via-[#EC4899] to-[#8B5CF6] hover:brightness-110 shadow-[0_8px_24px_rgba(236,72,153,0.45)] transition-all"
              >
                <span>Explore Climate Tools</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/categories"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold text-[#0F172A] dark:text-white bg-white/90 dark:bg-[#080E3B]/70 border border-[#CBD5E1] dark:border-[#38BDF8]/40 hover:border-[#2563EB] dark:hover:border-[#00E5FF] transition-all"
              >
                <span>Browse Categories</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/50 dark:border-[#38BDF8]/35 shadow-[0_20px_50px_rgba(8,14,59,0.45)]">
              <ResilientImage
                src={SITE_MEDIA.heroTech3d.src}
                alt={SITE_MEDIA.heroTech3d.alt}
                priority
                className="w-full h-[220px] sm:h-[300px] lg:h-[330px] object-cover"
              />
              <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#080E3B]/80 backdrop-blur-md border border-white/20 text-[10px] font-medium text-[#E2E8F0]">
                {SITE_MEDIA.heroTech3d.caption}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FIVE QUICK WEATHER FEATURE CARDS */}
      <section aria-label="Quick weather features" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-3.5">
        {QUICK_FEATURES.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <Link
              key={feat.to}
              to={feat.to}
              className={`group flex items-center gap-3 p-3.5 rounded-2xl bg-white/92 dark:bg-[#101B5C]/78 backdrop-blur-md border border-[#CBD5E1] dark:border-[#38BDF8]/30 hover:border-[#2563EB] dark:hover:border-[#00E5FF] shadow-md hover:-translate-y-0.5 transition-all ${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <span className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${feat.glow} flex items-center justify-center text-white shadow-[0_4px_14px_rgba(0,0,0,0.28)] shrink-0 group-hover:scale-105 transition-transform`}>
                <Icon className="w-5 h-5" />
              </span>
              <div className="min-w-0 leading-tight">
                <span className="block font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white truncate">
                  {feat.label}
                </span>
                <span className="block text-[12px] font-semibold text-[#475569] dark:text-[#00E5FF] truncate">
                  {feat.sub}
                </span>
              </div>
            </Link>
          );
        })}
      </section>

      {/* 3. HOMEPAGE SEARCH & FILTERS BAR */}
      <section aria-label="Search and filter tools" className="space-y-3">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="relative flex-1">
            <div className="flex items-center gap-3 px-4 sm:px-5 py-3 sm:py-3.5 rounded-full bg-white dark:bg-[#F8FAFF] border-2 border-[#CBD5E1] dark:border-[#00E5FF]/55 shadow-[0_10px_28px_rgba(8,14,59,0.22)] focus-within:border-[#2563EB] dark:focus-within:border-[#00E5FF]">
              <Search className="w-5 h-5 text-[#1E293B] shrink-0" />
              <input
                type="text"
                value={query}
                onFocus={() => setDropdownOpen(true)}
                onBlur={() => setTimeout(() => setDropdownOpen(false), 160)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setDropdownOpen(true);
                }}
                placeholder="Search weather tools, climate tools or categories..."
                aria-label="Search weather tools, climate tools or categories"
                className="flex-1 bg-transparent text-sm sm:text-[15px] font-medium text-[#0F172A] placeholder:text-[#64748B] focus:outline-none min-w-0"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="p-1 rounded-full text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Instant Autocomplete Dropdown */}
            {dropdownOpen && query.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-white dark:bg-[#0D164E] border border-[#CBD5E1] dark:border-[#38BDF8]/40 shadow-2xl overflow-hidden z-30 max-h-72 overflow-y-auto">
                {filteredTools.length === 0 ? (
                  <p className="p-4 text-xs text-center text-[#64748B] dark:text-[#94A3B8]">
                    No tools matched “{query}”. Try Live Weather, AQI, Forecast, or Carbon.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#E2E8F0] dark:divide-white/10">
                    {filteredTools.slice(0, 7).map((tool) => (
                      <li key={tool.slug}>
                        <button
                          type="button"
                          onMouseDown={() => navigate(tool.path)}
                          className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#EEF2FF] dark:hover:bg-[#2563EB]/25 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-8 h-8 rounded-lg bg-[#EEF2FF] dark:bg-[#080E3B] text-[#2563EB] dark:text-[#00E5FF] flex items-center justify-center shrink-0">
                              <ToolIcon name={tool.icon} className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-[#0F172A] dark:text-white truncate">{tool.name}</p>
                              <p className="text-[11px] text-[#64748B] dark:text-[#CBD5E1]/80 truncate">{tool.categoryLabel}</p>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#2563EB] dark:text-[#FACC15] shrink-0" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setFilterOpen((v) => !v)}
            aria-label="Toggle filters"
            aria-expanded={filterOpen}
            className={`relative w-12 h-12 sm:w-14 sm:h-12 rounded-2xl flex items-center justify-center border transition-all shrink-0 cursor-pointer shadow-lg ${
              filterOpen || activeFiltersCount > 0
                ? 'bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] border-[#00E5FF] text-white'
                : 'bg-white/95 dark:bg-[#101B5C] border-[#CBD5E1] dark:border-[#38BDF8]/40 text-[#0F172A] dark:text-white hover:border-[#00E5FF]'
            }`}
          >
            <SlidersHorizontal className="w-5 h-5" />
            {activeFiltersCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#FACC15] text-[#080E3B] text-[10px] font-extrabold flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>

        {/* Collapsible Filter Panel */}
        {filterOpen && (
          <div className="rounded-3xl p-4 sm:p-5 bg-white/95 dark:bg-[#101B5C]/90 backdrop-blur-md border border-[#CBD5E1] dark:border-[#38BDF8]/30 shadow-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="space-y-1 text-xs font-bold text-[#334155] dark:text-[#CBD5E1]">
              <span>Category (15)</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-sm text-[#0F172A] dark:text-white"
              >
                <option value="all">All Categories</option>
                {DISPLAY_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </label>

            <label className="space-y-1 text-xs font-bold text-[#334155] dark:text-[#CBD5E1]">
              <span>Tool / Measurement Type</span>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-sm text-[#0F172A] dark:text-white"
              >
                <option value="all">All Types</option>
                <option value="live">Live Meteorological API</option>
                <option value="archive">Historical Dataset</option>
                <option value="formula">Exact Formula / Converter</option>
                <option value="estimate">Environmental Estimator</option>
              </select>
            </label>

            <label className="space-y-1 text-xs font-bold text-[#334155] dark:text-[#CBD5E1]">
              <span>Country Hub</span>
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-sm text-[#0F172A] dark:text-white"
              >
                <option value="all">Global (All 10)</option>
                {COUNTRIES_CATALOG.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.flag} {c.name}</option>
                ))}
              </select>
            </label>

            <label className="space-y-1 text-xs font-bold text-[#334155] dark:text-[#CBD5E1]">
              <span>Sort Order</span>
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value as 'relevance' | 'az')}
                className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-sm text-[#0F172A] dark:text-white"
              >
                <option value="relevance">Relevance</option>
                <option value="az">Alphabetical (A–Z)</option>
              </select>
            </label>
          </div>
        )}

        {/* Active Filter Chips & Instant Results Preview */}
        {showInlineResults && (
          <div className="rounded-3xl p-4 sm:p-5 bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-[#0F172A] dark:text-white">
                  {filteredTools.length} matching {filteredTools.length === 1 ? 'tool' : 'tools'}
                </span>
                {selectedCategory !== 'all' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#2563EB]/15 text-[#2563EB] dark:text-[#00E5FF]">
                    {DISPLAY_CATEGORIES.find((c) => c.slug === selectedCategory)?.shortName}
                    <button type="button" onClick={() => setSelectedCategory('all')} className="cursor-pointer"><X className="w-3 h-3" /></button>
                  </span>
                )}
                {selectedType !== 'all' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-500/15 text-purple-600 dark:text-purple-300">
                    {selectedType}
                    <button type="button" onClick={() => setSelectedType('all')} className="cursor-pointer"><X className="w-3 h-3" /></button>
                  </span>
                )}
                {selectedCountry !== 'all' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                    {COUNTRIES_CATALOG.find((c) => c.slug === selectedCountry)?.shortName}
                    <button type="button" onClick={() => setSelectedCountry('all')} className="cursor-pointer"><X className="w-3 h-3" /></button>
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-bold text-[#2563EB] dark:text-[#FACC15] hover:underline cursor-pointer"
              >
                Clear All
              </button>
            </div>

            {filteredTools.length === 0 ? (
              <p className="text-sm text-[#64748B] dark:text-[#94A3B8] py-4 text-center">
                No tools matched your search and filters. Click Clear All to see all {TOOLS_CATALOG.length} tools.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {filteredTools.slice(0, 9).map((tool) => (
                  <Link
                    key={tool.slug}
                    to={tool.path}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-[#F8FAFC] dark:bg-[#080E3B]/70 border border-[#CBD5E1]/70 dark:border-[#38BDF8]/20 hover:border-[#2563EB] dark:hover:border-[#00E5FF] transition-all"
                  >
                    <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] text-white flex items-center justify-center shrink-0">
                      <ToolIcon name={tool.icon} className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#0F172A] dark:text-white truncate">{tool.name}</p>
                      <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8] truncate">{tool.categoryLabel}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {filteredTools.length > 9 && (
              <div className="text-center pt-1">
                <Link
                  to={query.trim() ? `/all-tools?q=${encodeURIComponent(query.trim())}` : '/all-tools'}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] dark:text-[#00E5FF] hover:underline"
                >
                  <span>View all {filteredTools.length} matching tools</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>
        )}
      </section>

      {/* 4. 15-CATEGORY AUTO-SCROLLING CIRCULAR CAROUSEL */}
      <section aria-labelledby="popular-categories-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] text-white flex items-center justify-center shadow shrink-0">
              <Layers className="w-4 h-4" />
            </span>
            <h2
              id="popular-categories-heading"
              className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFF] truncate"
            >
              Popular Climate Tool Categories
            </h2>
          </div>

          <Link
            to="/categories"
            className="shrink-0 inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#7C3AED] to-[#2563EB] border border-[#00E5FF]/40 shadow hover:brightness-110 transition"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <CategoryCarousel />
      </section>

      {/* 5. EXPLORE WEATHER TOOLS BY COUNTRY (10 FLAGS) */}
      <section aria-labelledby="countries-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#38BDF8] to-[#8B5CF6] text-white flex items-center justify-center shadow shrink-0">
              <Globe2 className="w-4 h-4" />
            </span>
            <h2
              id="countries-heading"
              className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFF] truncate"
            >
              Explore Weather Tools by Country
            </h2>
          </div>

          <Link
            to="/countries"
            className="shrink-0 inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#7C3AED] to-[#2563EB] border border-[#00E5FF]/40 shadow hover:brightness-110 transition"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-5 sm:grid-cols-5 lg:grid-cols-10 gap-2.5 sm:gap-3">
          {COUNTRIES_CATALOG.map((country) => (
            <Link
              key={country.slug}
              to={country.path}
              className="group flex flex-col items-center justify-center gap-1.5 p-2.5 sm:p-3 rounded-2xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 hover:border-[#2563EB] dark:hover:border-[#00E5FF] shadow-md hover:-translate-y-0.5 transition-all"
            >
              <span className="text-2xl sm:text-3xl leading-none group-hover:scale-110 transition-transform" aria-hidden="true">
                {country.flag}
              </span>
              <span className="text-[10.5px] sm:text-xs font-bold text-[#0F172A] dark:text-[#F1F5F9] truncate max-w-full">
                {country.shortName}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. TWO 3D CLIMATE FEATURE BANNERS */}
      <section aria-label="Featured experiences" className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Banner 1: Check Live Weather & Forecast */}
        <Link
          to="/tools/live-weather"
          className="group relative overflow-hidden rounded-[1.75rem] border border-[#38BDF8]/40 bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#7C3AED] p-5 sm:p-6 shadow-[0_14px_38px_rgba(37,99,235,0.32)] flex items-center gap-4 min-h-[175px]"
        >
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden shrink-0 border border-white/30 shadow-lg">
            <ResilientImage
              src={SITE_MEDIA.bannerLiveGlobe3d.src}
              alt={SITE_MEDIA.bannerLiveGlobe3d.alt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="min-w-0 space-y-2 text-white">
            <h3 className="font-display text-lg sm:text-2xl font-extrabold leading-tight">
              Check Live Weather &amp; Forecast
            </h3>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed line-clamp-2">
              Real-time conditions, hourly trends &amp; 15-day outlooks for any location worldwide.
            </p>
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold text-[#080E3B] bg-gradient-to-r from-[#67E8F9] to-[#00E5FF] shadow-md">
              <span>Check Now</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </Link>

        {/* Banner 2: Explore Climate Data */}
        <Link
          to="/tools/climate-data-analyzer"
          className="group relative overflow-hidden rounded-[1.75rem] border border-[#4ADE80]/40 bg-gradient-to-r from-[#065F46] via-[#047857] to-[#0F766E] p-5 sm:p-6 shadow-[0_14px_38px_rgba(16,185,129,0.28)] flex items-center gap-4 min-h-[175px]"
        >
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden shrink-0 border border-white/30 shadow-lg">
            <ResilientImage
              src={SITE_MEDIA.bannerClimateEnergy3d.src}
              alt={SITE_MEDIA.bannerClimateEnergy3d.alt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="min-w-0 space-y-2 text-white">
            <h3 className="font-display text-lg sm:text-2xl font-extrabold leading-tight">
              Explore Climate Data
            </h3>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed line-clamp-2">
              Track global temperature anomalies, CO₂ trends, sea level rise &amp; clean energy metrics.
            </p>
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold text-[#080E3B] bg-gradient-to-r from-[#BEF264] to-[#4ADE80] shadow-md">
              <span>View Insights</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </Link>
      </section>

      {/* 7. TRUST & FEATURE STRIP (HONEST DYNAMIC COUNTS ONLY) */}
      <section aria-label="Platform highlights" className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 rounded-3xl p-4 sm:p-5 bg-white/90 dark:bg-[#101B5C]/75 border border-[#CBD5E1] dark:border-[#38BDF8]/25 shadow-md">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5" />
          </span>
          <div className="leading-tight min-w-0">
            <p className="font-display text-sm font-extrabold text-[#0F172A] dark:text-white">
              {TOOLS_CATALOG.length}+ Climate &amp; Eco Tools
            </p>
            <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">Across 15 categories</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </span>
          <div className="leading-tight min-w-0">
            <p className="font-display text-sm font-extrabold text-[#0F172A] dark:text-white">
              Accurate &amp; Verified
            </p>
            <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">Open-Meteo, NASA &amp; NOAA</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-500 flex items-center justify-center shrink-0">
            <Wind className="w-5 h-5" />
          </span>
          <div className="leading-tight min-w-0">
            <p className="font-display text-sm font-extrabold text-[#0F172A] dark:text-white">
              Live AQI &amp; Forecasts
            </p>
            <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">15-day global coverage</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-500 flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </span>
          <div className="leading-tight min-w-0">
            <p className="font-display text-sm font-extrabold text-[#0F172A] dark:text-white">
              10 Country Hubs
            </p>
            <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">Students, travelers &amp; teams</p>
          </div>
        </div>
      </section>

      {/* 8. FEATURED CLIMATE TOOLS ROW */}
      <section aria-labelledby="featured-tools-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FACC15] to-[#F59E0B] text-[#080E3B] flex items-center justify-center shadow shrink-0">
              <Star className="w-4 h-4 fill-current" />
            </span>
            <h2
              id="featured-tools-heading"
              className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFF] truncate"
            >
              Featured Climate Tools
            </h2>
          </div>

          <Link
            to="/all-tools"
            className="shrink-0 inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#7C3AED] to-[#2563EB] border border-[#00E5FF]/40 shadow hover:brightness-110 transition"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {featuredTools.map(({ tool, label, accent }) => (
            <Link
              key={tool.slug}
              to={tool.path}
              className="group flex items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#F8FAFF] border border-[#CBD5E1] dark:border-[#00E5FF]/40 shadow-md hover:-translate-y-0.5 hover:shadow-xl transition-all"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className={`w-10 h-10 rounded-xl bg-gradient-to-br ${accent} text-white flex items-center justify-center shrink-0 shadow-sm`}>
                  <ToolIcon name={tool.icon} className="w-5 h-5" />
                </span>
                <span className="font-display text-[13px] font-extrabold text-[#0F172A] leading-tight line-clamp-2">
                  {label}
                </span>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#FACC15] text-[#080E3B] flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform shadow-sm">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
