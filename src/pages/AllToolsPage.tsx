import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolCard } from '../components/ToolCard';
import {
  TOOL_CATEGORIES,
  ToolCategoryId,
  TOOLS_CATALOG,
} from '../tools/toolsCatalog';
import { CATEGORY_PAGES } from '../seo/siteRoutes';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';

type FilterTab = 'all' | 'popular' | ToolCategoryId;

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('category') as FilterTab | null) ?? 'all';
  const initialQuery = searchParams.get('q') ?? '';

  const [activeTab, setActiveTab] = useState<FilterTab>(
    ['all', 'popular', 'weather', 'climate', 'environment', 'utilities'].includes(initialCat)
      ? initialCat
      : 'all'
  );
  const [query, setQuery] = useState(initialQuery);

  const jsonLd = useMemo(
    () =>
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'All Tools', path: '/all-tools' },
      ]),
    []
  );

  useSeo({
    title: 'All 25 Weather, Climate & Environmental Tools | RajClimateBox',
    description:
      'Browse and search all 25 free online weather checkers, climate data explorers, environmental footprint calculators, and meteorological unit converters on RajClimateBox.',
    canonicalPath: '/all-tools',
    jsonLd,
  });

  const handleTabChange = (next: FilterTab) => {
    setActiveTab(next);
    const params = new URLSearchParams(searchParams);
    if (next === 'all') params.delete('category');
    else params.set('category', next);
    setSearchParams(params, { replace: true });
  };

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS_CATALOG.filter((tool) => {
      if (activeTab === 'popular' && !tool.popular) return false;
      if (activeTab !== 'all' && activeTab !== 'popular' && tool.category !== activeTab) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.summary.toLowerCase().includes(q) ||
        tool.categoryLabel.toLowerCase().includes(q) ||
        tool.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [activeTab, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'All Tools' }]} />

      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">
          Complete Directory · 25 Tools
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172C35] dark:text-[#EAF5F6]">
          All Weather, Climate & Environmental Tools
        </h1>
        <p className="text-base text-[#556B73] dark:text-[#9BB5BF] leading-relaxed">
          Search by tool name, meteorological parameter, or environmental metric. Or browse dedicated category hubs:{' '}
          {CATEGORY_PAGES.map((cat, idx) => (
            <React.Fragment key={cat.slug}>
              {idx > 0 && ' · '}
              <Link to={cat.path} className="font-medium text-[#087F8C] dark:text-[#65C7A5] hover:underline">
                {cat.name}
              </Link>
            </React.Fragment>
          ))}.
        </p>
      </header>

      {/* Search + Category Filter Bar */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-[#71838A] absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tools by name or keyword (e.g., dew point, UV, CO2, carbon, solar, pressure)..."
            aria-label="Search tools"
            className="w-full h-12 pl-11 pr-10 rounded-xl bg-[#F4FAFA] dark:bg-[#091D27] border border-[#DFEBEB] dark:border-[#1E3F4F] text-sm text-[#172C35] dark:text-[#EAF5F6] placeholder:text-[#71838A] focus:border-[#087F8C] dark:focus:border-[#65C7A5] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#71838A] hover:text-[#172C35] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: `All Tools (${TOOLS_CATALOG.length})` },
                { id: 'popular', label: 'Popular' },
                ...TOOL_CATEGORIES.map((c) => ({ id: c.id, label: `${c.name} (${c.count})` })),
              ] as Array<{ id: FilterTab; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#087F8C] text-white'
                    : 'bg-[#F4FAFA] dark:bg-[#091D27] border border-[#DFEBEB] dark:border-[#1E3F4F] text-[#556B73] dark:text-[#9BB5BF] hover:border-[#087F8C]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="text-xs font-data text-[#556B73] dark:text-[#8DA9B3]">
            Showing {filteredTools.length} of {TOOLS_CATALOG.length} tools
          </p>
        </div>
      </div>

      <AdsterraBanner variant="320x50" slotName="all-tools-mobile" mobileOnly />

      {/* Results Grid or Empty State with Desktop Sidebar */}
      <div className="flex flex-col xl:flex-row xl:items-start gap-8">
        <div className="flex-1 min-w-0">
          {filteredTools.length === 0 ? (
            <div className="p-12 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] text-center space-y-3">
              <h2 className="text-lg font-bold text-[#172C35] dark:text-[#EAF5F6]">
                No matching tools found
              </h2>
              <p className="text-sm text-[#556B73] dark:text-[#9BB5BF] max-w-md mx-auto">
                No tools matched “{query}” in the selected category. Reset your filters to browse all 25 climate and weather tools.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  handleTabChange('all');
                }}
                className="mt-2 px-5 py-2.5 rounded-xl bg-[#087F8C] text-white text-sm font-semibold hover:bg-[#066873] cursor-pointer"
              >
                Reset Filters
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
