import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import {
  DISPLAY_CATEGORIES,
  getDisplayCategoryBySlug,
  getToolsForDisplayCategory,
} from '../data/displayCategories';
import { getCategoryPageBySlug } from '../seo/siteRoutes';
import { getToolsByCategory, TOOLS_CATALOG } from '../tools/toolsCatalog';
import { ToolOrbCard } from '../components/ToolOrbCard';
import { ToolIcon } from '../components/ToolIcon';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { NotFoundPage } from './NotFoundPage';

export function CategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const [query, setQuery] = useState('');

  const displayCategory = categorySlug ? getDisplayCategoryBySlug(categorySlug) : undefined;
  const legacyCategory = !displayCategory && categorySlug ? getCategoryPageBySlug(categorySlug) : undefined;

  const title = displayCategory?.name ?? legacyCategory?.name ?? 'Category Not Found';
  const description = displayCategory?.description ?? legacyCategory?.seoDescription ?? '';
  const canonicalPath = displayCategory?.path ?? legacyCategory?.path ?? '/categories';

  const tools = useMemo(() => {
    if (displayCategory) return getToolsForDisplayCategory(displayCategory.slug);
    if (legacyCategory) return getToolsByCategory(legacyCategory.id);
    return [];
  }, [displayCategory, legacyCategory]);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tools;
    return tools.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortTitle.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [tools, query]);

  const jsonLd = useMemo(() => {
    if (!displayCategory && !legacyCategory) return undefined;
    return buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Categories', path: '/categories' },
      { name: title, path: canonicalPath },
    ]);
  }, [displayCategory, legacyCategory, title, canonicalPath]);

  useSeo({
    title: `${title} (${tools.length} Tools) | RajClimateBox`,
    description: description || `Explore free ${title} on RajClimateBox.`,
    canonicalPath,
    noindex: !displayCategory && !legacyCategory,
    jsonLd,
  });

  if (!displayCategory && !legacyCategory) {
    return <NotFoundPage />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Categories', to: '/categories' },
          { label: title },
        ]}
      />

      {/* Glowing Category Hero Header */}
      <header className="relative overflow-hidden rounded-[2rem] p-6 sm:p-9 border border-[#CBD5E1] dark:border-[#38BDF8]/30 bg-white/90 dark:bg-[#101B5C]/78 backdrop-blur-md shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          {/* Glowing Circular Orb */}
          <div
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center border border-white/50 shrink-0"
            style={{
              background: displayCategory
                ? `radial-gradient(circle at 30% 24%, rgba(255,255,255,0.52) 0%, transparent 54%), radial-gradient(circle at 50% 62%, ${displayCategory.orbFrom}, ${displayCategory.orbVia} 56%, ${displayCategory.orbTo} 100%)`
                : 'radial-gradient(circle at 30% 24%, rgba(255,255,255,0.52) 0%, transparent 54%), radial-gradient(circle at 50% 62%, #38BDF8, #2563EB 56%, #7C3AED 100%)',
              boxShadow: `0 0 32px ${displayCategory?.glowColor ?? 'rgba(0,229,255,0.5)'}`,
            }}
          >
            <ToolIcon
              name={displayCategory?.icon ?? 'Layers'}
              className="w-11 h-11 sm:w-12 sm:h-12 text-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.4)]"
            />
          </div>

          <div className="space-y-2.5 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-3 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-[#FACC15] text-[#080E3B]">
                {tools.length} {tools.length === 1 ? 'Tool' : 'Tools'}
              </span>
              <span className="text-xs font-semibold text-[#64748B] dark:text-[#00E5FF]">
                RajClimateBox Category
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFF]">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1] max-w-3xl leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </header>

      {/* Category Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1 max-w-lg flex items-center gap-3 px-4 py-2.5 rounded-full bg-white/95 dark:bg-[#101B5C]/85 border border-[#CBD5E1] dark:border-[#38BDF8]/35 shadow">
          <Search className="w-4 h-4 text-[#2563EB] dark:text-[#00E5FF] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search inside ${title}...`}
            aria-label={`Search tools in ${title}`}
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
        <p className="text-xs font-bold text-[#64748B] dark:text-[#CBD5E1]">
          Showing {filteredTools.length} of {tools.length} tools
        </p>
      </div>

      {/* Circular 3D Tool Icon Cards Grid */}
      {filteredTools.length === 0 ? (
        <div className="rounded-3xl p-10 text-center bg-white/85 dark:bg-[#101B5C]/70 border border-[#CBD5E1] dark:border-[#38BDF8]/25">
          <p className="font-display text-lg font-bold text-[#0F172A] dark:text-white">
            No tools matched “{query}” in {title}
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-4 px-5 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] cursor-pointer"
          >
            Show All {tools.length} Tools
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredTools.map((tool) => (
            <ToolOrbCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}

      <AdsterraBanner variant="320x50" slotName="category-mobile-bottom" mobileOnly />

      {/* Browse Other Categories */}
      <section className="space-y-4 pt-4 border-t border-[#CBD5E1]/70 dark:border-[#38BDF8]/18">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
            Explore Other Categories
          </h2>
          <Link to="/categories" className="text-xs font-bold text-[#2563EB] dark:text-[#FACC15] hover:underline">
            All 15 Categories →
          </Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {DISPLAY_CATEGORIES.filter((c) => c.slug !== categorySlug).slice(0, 10).map((cat) => (
            <Link
              key={cat.slug}
              to={cat.path}
              className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/85 dark:bg-[#101B5C]/75 border border-[#CBD5E1] dark:border-[#38BDF8]/25 text-[#1E293B] dark:text-[#F1F5F9] hover:border-[#2563EB] dark:hover:border-[#00E5FF] transition"
            >
              {cat.shortName}
            </Link>
          ))}
          <Link
            to="/all-tools"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#2563EB] text-white"
          >
            All {TOOLS_CATALOG.length} Tools
          </Link>
        </div>
      </section>
    </div>
  );
}
