import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { DISPLAY_CATEGORIES, getDisplayCategoryCount } from '../data/displayCategories';
import { TOOLS_CATALOG } from '../tools/toolsCatalog';
import { CategoryOrb } from '../components/CategoryOrb';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';

export function CategoriesIndexPage() {
  const [query, setQuery] = useState('');

  useSeo({
    title: `All 15 Weather, Climate & AQI Tool Categories | RajClimateBox`,
    description: `Browse all 15 glowing categories across ${TOOLS_CATALOG.length} free weather, forecast, air quality (AQI), temperature, solar, water, and environmental tools.`,
    canonicalPath: '/categories',
    jsonLd: buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Categories', path: '/categories' },
    ]),
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DISPLAY_CATEGORIES;
    return DISPLAY_CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(q) ||
        cat.shortName.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'All Categories' }]} />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#FACC15] text-[#080E3B] shadow">
          15 Tool Categories
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFF]">
          Weather, Climate &amp; Eco <span className="text-[#2563EB] dark:text-[#00E5FF]">Categories</span>
        </h1>
        <p className="text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]">
          Explore {TOOLS_CATALOG.length} verified tools grouped across 15 specialized categories. Every tool count is calculated live from the working tool catalogue.
        </p>
      </div>

      {/* Category Search */}
      <div className="max-w-xl mx-auto">
        <div className="flex items-center gap-3 px-4 py-3 rounded-full bg-white/95 dark:bg-[#101B5C]/85 border border-[#CBD5E1] dark:border-[#38BDF8]/35 shadow-lg">
          <Search className="w-5 h-5 text-[#2563EB] dark:text-[#00E5FF] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter the 15 categories..."
            aria-label="Filter categories"
            className="flex-1 bg-transparent text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear filter"
              className="p-1 rounded-full text-[#64748B] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Glowing 15 Circular Orbs Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl p-10 text-center bg-white/80 dark:bg-[#101B5C]/65 border border-[#CBD5E1] dark:border-[#38BDF8]/25">
          <p className="font-display text-lg font-bold text-[#0F172A] dark:text-white">
            No categories matched “{query}”
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-4 px-5 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] cursor-pointer"
          >
            Show All 15 Categories
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-8 justify-items-center pt-2">
          {filtered.map((cat) => (
            <div key={cat.slug} className="flex flex-col items-center text-center max-w-[190px]">
              <CategoryOrb category={cat} toolCount={getDisplayCategoryCount(cat.slug)} />
              <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]/85 line-clamp-2 px-1">
                {cat.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
