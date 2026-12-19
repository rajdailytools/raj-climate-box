import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolCard } from '../components/ToolCard';
import {
  TOOL_CATEGORIES,
  ToolCategoryId,
  ToolDefinition,
  TOOLS_CATALOG,
} from '../tools/toolsCatalog';
import {
  COUNTRIES_CATALOG,
  CountrySlug,
  getCountryBySlug,
  getSavedCountrySlug,
} from '../data/countries';
import { CATEGORY_PAGES } from '../seo/siteRoutes';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';

type SortOption = 'relevance' | 'alphabetical' | 'recent';
type DataNatureFilter = 'all' | ToolDefinition['dataNature'];

const TOOL_TYPE_OPTIONS: Array<{ value: DataNatureFilter; label: string }> = [
  { value: 'all', label: 'All Tool Types' },
  { value: 'Exact Scientific Formula', label: 'Calculators & Formulas' },
  { value: 'Environmental Estimate Model', label: 'Impact Estimators' },
  { value: 'Live Meteorological API', label: 'Live Weather API' },
  { value: 'Historical Observed Dataset', label: 'Climate Datasets' },
];

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const savedCountry = useMemo(() => getSavedCountrySlug(), []);

  const initialCat = searchParams.get('category') ?? 'all';
  const validCategories = ['all', ...TOOL_CATEGORIES.map((c) => c.id)];

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState<'all' | ToolCategoryId>(
    validCategories.includes(initialCat) ? (initialCat as 'all' | ToolCategoryId) : 'all'
  );
  const [selectedCountry, setSelectedCountry] = useState<'all' | CountrySlug>(() => {
    const param = searchParams.get('country');
    if (param && getCountryBySlug(param)) return param as CountrySlug;
    return 'all';
  });
  const [selectedType, setSelectedType] = useState<DataNatureFilter>('all');
  const [onlyPopular, setOnlyPopular] = useState(searchParams.get('popular') === '1');
  const [onlyRecent, setOnlyRecent] = useState(searchParams.get('recent') === '1');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const jsonLd = useMemo(
    () =>
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'All Tools', path: '/all-tools' },
      ]),
    []
  );

  useSeo({
    title: `All ${TOOLS_CATALOG.length} Climate, Weather & Environmental Tools | RajClimateBox`,
    description: `Search and filter all ${TOOLS_CATALOG.length} free climate, weather, carbon footprint, energy, water, recycling, and temperature tools across 10 countries on RajClimateBox.`,
    canonicalPath: '/all-tools',
    jsonLd,
  });

  const syncParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || value === '0') next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const resetAllFilters = () => {
    setQuery('');
    setSelectedCategory('all');
    setSelectedCountry('all');
    setSelectedType('all');
    setOnlyPopular(false);
    setOnlyRecent(false);
    setSortBy('relevance');
    setSearchParams({}, { replace: true });
  };

  const activeCountryProfile = selectedCountry !== 'all' ? getCountryBySlug(selectedCountry) : undefined;

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = TOOLS_CATALOG.filter((tool) => {
      if (selectedCategory !== 'all' && tool.category !== selectedCategory) return false;
      if (selectedType !== 'all' && tool.dataNature !== selectedType) return false;
      if (onlyPopular && !tool.popular) return false;
      if (onlyRecent && !tool.recentlyAdded) return false;

      if (activeCountryProfile) {
        const matchesRec = activeCountryProfile.recommendedToolSlugs.includes(tool.slug);
        const matchesTag = (tool.countryTags ?? []).some(
          (t) => t.toLowerCase() === activeCountryProfile.slug
        );
        if (!matchesRec && !matchesTag) return false;
      }

      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortTitle.toLowerCase().includes(q) ||
        tool.summary.toLowerCase().includes(q) ||
        tool.categoryLabel.toLowerCase().includes(q) ||
        tool.keywords.some((kw) => kw.toLowerCase().includes(q)) ||
        (tool.countryTags ?? []).some((ct) => ct.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'alphabetical') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'recent') {
      return [...list].sort((a, b) => {
        const recDiff = Number(Boolean(b.recentlyAdded)) - Number(Boolean(a.recentlyAdded));
        return recDiff !== 0 ? recDiff : b.id - a.id;
      });
    }

    // Relevance sort when query is present, otherwise popular first then catalog order
    if (q) {
      const score = (t: ToolDefinition) => {
        const n = t.name.toLowerCase();
        if (n.startsWith(q)) return 4;
        if (n.includes(q)) return 3;
        if (t.keywords.some((k) => k.toLowerCase().includes(q))) return 2;
        return 1;
      };
      return [...list].sort((a, b) => score(b) - score(a) || a.name.localeCompare(b.name));
    }

    return [...list].sort(
      (a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)) || a.id - b.id
    );
  }, [query, selectedCategory, selectedType, onlyPopular, onlyRecent, activeCountryProfile, sortBy]);

  const activeChips: Array<{ id: string; label: string; onRemove: () => void }> = [];
  if (query.trim()) {
    activeChips.push({
      id: 'q',
      label: `Search: “${query.trim()}”`,
      onRemove: () => {
        setQuery('');
        syncParam('q', null);
      },
    });
  }
  if (selectedCategory !== 'all') {
    const cName = TOOL_CATEGORIES.find((c) => c.id === selectedCategory)?.name ?? selectedCategory;
    activeChips.push({
      id: 'category',
      label: `Category: ${cName}`,
      onRemove: () => {
        setSelectedCategory('all');
        syncParam('category', null);
      },
    });
  }
  if (activeCountryProfile) {
    activeChips.push({
      id: 'country',
      label: `Country: ${activeCountryProfile.flag} ${activeCountryProfile.name}`,
      onRemove: () => {
        setSelectedCountry('all');
        syncParam('country', null);
      },
    });
  }
  if (selectedType !== 'all') {
    const tLabel = TOOL_TYPE_OPTIONS.find((o) => o.value === selectedType)?.label ?? selectedType;
    activeChips.push({
      id: 'type',
      label: `Type: ${tLabel}`,
      onRemove: () => setSelectedType('all'),
    });
  }
  if (onlyPopular) {
    activeChips.push({
      id: 'popular',
      label: 'Popular Only',
      onRemove: () => {
        setOnlyPopular(false);
        syncParam('popular', null);
      },
    });
  }
  if (onlyRecent) {
    activeChips.push({
      id: 'recent',
      label: 'Recently Added',
      onRemove: () => {
        setOnlyRecent(false);
        syncParam('recent', null);
      },
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'All Tools' }]} />

      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16]">
          Complete Tools Directory · <span className="font-data">{TOOLS_CATALOG.length}</span> Free Instruments
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#163326] dark:text-[#E8F4ED]">
          All Climate, Weather & Sustainability Tools
        </h1>
        <p className="text-base text-[#4F6B5D] dark:text-[#9DB8A9] leading-relaxed">
          Combine search, category, country, tool type, and sorting filters to find the exact calculator or live tool you need. Category hubs:{' '}
          {CATEGORY_PAGES.map((cat, idx) => (
            <React.Fragment key={cat.slug}>
              {idx > 0 && ' · '}
              <Link to={cat.path} className="font-medium text-[#15803D] dark:text-[#84CC16] hover:underline">
                {cat.name}
              </Link>
            </React.Fragment>
          ))}.
        </p>
      </header>

      {/* Optional Saved Country Helper (Never Forced) */}
      {savedCountry && selectedCountry === 'all' && (() => {
        const saved = getCountryBySlug(savedCountry);
        if (!saved) return null;
        return (
          <div className="px-4 py-3 rounded-xl bg-[#EAF5EE] dark:bg-[#10221A] border border-[#C6E2D2] dark:border-[#214034] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <span className="text-[#163326] dark:text-[#D5EAE0]">
              Your saved preferred country is <strong>{saved.flag} {saved.name}</strong>. Would you like to filter recommended tools?
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedCountry(saved.slug);
                syncParam('country', saved.slug);
              }}
              className="font-semibold text-[#15803D] dark:text-[#84CC16] hover:underline cursor-pointer"
            >
              Apply {saved.shortName} filter
            </button>
          </div>
        );
      })()}

      {/* Search + Combined Filter Control Surface */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#6B8778] absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                syncParam('q', e.target.value.trim() || null);
              }}
              placeholder="Search tools, formulas, or keywords (e.g., rainwater, solar, LED, car emissions, dew point)..."
              aria-label="Search tools"
              className="w-full h-12 pl-11 pr-10 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm text-[#163326] dark:text-[#E8F4ED] placeholder:text-[#6B8778] focus:border-[#15803D] dark:focus:border-[#84CC16] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  syncParam('q', null);
                }}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#6B8778] hover:text-[#163326] dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center gap-2 h-12 px-4 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm font-semibold text-[#163326] dark:text-[#E8F4ED] cursor-pointer shrink-0"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#15803D] dark:text-[#84CC16]" aria-hidden="true" />
            <span>Filters{activeChips.length > 0 ? ` (${activeChips.length})` : ''}</span>
          </button>
        </div>

        {/* Combined Filter Controls (collapsible on mobile, always open on lg+) */}
        <div className={`${mobileFiltersOpen ? 'block' : 'hidden'} lg:block space-y-4 pt-1`}>
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: `All Categories (${TOOLS_CATALOG.length})` },
                ...TOOL_CATEGORIES.map((c) => ({ id: c.id, label: `${c.shortName} (${c.count})` })),
              ] as Array<{ id: 'all' | ToolCategoryId; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(tab.id);
                  syncParam('category', tab.id);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-[#15803D] text-white'
                    : 'bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-[#4F6B5D] dark:text-[#9DB8A9] hover:border-[#15803D]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Dropdowns + Toggles Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
            <div className="lg:col-span-3">
              <label htmlFor="filter-country" className="sr-only">Filter by country</label>
              <select
                id="filter-country"
                value={selectedCountry}
                onChange={(e) => {
                  const val = e.target.value as 'all' | CountrySlug;
                  setSelectedCountry(val);
                  syncParam('country', val);
                }}
                className="w-full h-10 px-3 rounded-lg bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-xs font-medium text-[#163326] dark:text-[#E8F4ED] focus:border-[#15803D] focus:outline-none"
              >
                <option value="all">All Countries (Global)</option>
                {COUNTRIES_CATALOG.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.flag} {c.name} ({c.currencyCode})
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="filter-type" className="sr-only">Filter by tool type</label>
              <select
                id="filter-type"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as DataNatureFilter)}
                className="w-full h-10 px-3 rounded-lg bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-xs font-medium text-[#163326] dark:text-[#E8F4ED] focus:border-[#15803D] focus:outline-none"
              >
                {TOOL_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="filter-sort" className="sr-only">Sort tools</label>
              <select
                id="filter-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full h-10 px-3 rounded-lg bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-xs font-medium text-[#163326] dark:text-[#E8F4ED] focus:border-[#15803D] focus:outline-none"
              >
                <option value="relevance">Sort: Relevance</option>
                <option value="alphabetical">Sort: Alphabetical (A–Z)</option>
                <option value="recent">Sort: Recently Added</option>
              </select>
            </div>

            <div className="lg:col-span-3 flex items-center gap-2">
              <button
                type="button"
                aria-pressed={onlyPopular}
                onClick={() => {
                  const next = !onlyPopular;
                  setOnlyPopular(next);
                  syncParam('popular', next ? '1' : null);
                }}
                className={`flex-1 h-10 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  onlyPopular
                    ? 'bg-[#0284C7] text-white'
                    : 'bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-[#4F6B5D] dark:text-[#9DB8A9] hover:border-[#0284C7]'
                }`}
              >
                Popular
              </button>
              <button
                type="button"
                aria-pressed={onlyRecent}
                onClick={() => {
                  const next = !onlyRecent;
                  setOnlyRecent(next);
                  syncParam('recent', next ? '1' : null);
                }}
                className={`flex-1 h-10 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  onlyRecent
                    ? 'bg-[#166534] text-white'
                    : 'bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-[#4F6B5D] dark:text-[#9DB8A9] hover:border-[#166534]'
                }`}
              >
                New
              </button>
            </div>
          </div>
        </div>

        {/* Active Chips & Result Count */}
        <div className="pt-3 border-t border-[#E3F0E8] dark:border-[#1B352A] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <span
                key={chip.id}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EAF5EE] dark:bg-[#1B372B] text-xs font-medium text-[#163326] dark:text-[#D5EAE0]"
              >
                <span>{chip.label}</span>
                <button
                  type="button"
                  onClick={chip.onRemove}
                  aria-label={`Remove ${chip.label}`}
                  className="hover:text-[#15803D] dark:hover:text-[#84CC16] cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            {activeChips.length > 0 && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] dark:text-[#84CC16] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Clear All Filters</span>
              </button>
            )}
          </div>

          <p className="text-xs font-data text-[#5A7567] dark:text-[#8AA697]" aria-live="polite">
            Showing {filteredTools.length} of {TOOLS_CATALOG.length} tools
          </p>
        </div>
      </div>

      <AdsterraBanner variant="320x50" slotName="all-tools-mobile" mobileOnly />

      {/* Results Grid or Empty State with Desktop Sidebar */}
      <div className="flex flex-col xl:flex-row xl:items-start gap-8">
        <div className="flex-1 min-w-0">
          {filteredTools.length === 0 ? (
            <div className="p-12 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] text-center space-y-3">
              <h2 className="text-lg font-bold text-[#163326] dark:text-[#E8F4ED]">
                No matching tools found
              </h2>
              <p className="text-sm text-[#4F6B5D] dark:text-[#9DB8A9] max-w-md mx-auto">
                No tools matched your current search and filter combination. Clear your filters to browse all {TOOLS_CATALOG.length} tools.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-2 px-5 py-2.5 rounded-xl bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          )}
        </div>

        <div className="hidden xl:block w-[196px] shrink-0 xl:sticky xl:top-24">
          <AdsterraBanner variant="160x300" slotName="all-tools-desktop-sidebar" desktopOnly />
        </div>
      </div>
    </div>
  );
}
