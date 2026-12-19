import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolCard } from '../components/ToolCard';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { CATEGORY_PAGES, getCategoryPageBySlug, SITE_ORIGIN } from '../seo/siteRoutes';
import { getToolsByCategory } from '../tools/toolsCatalog';
import { COUNTRIES_CATALOG } from '../data/countries';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { NotFoundPage } from './NotFoundPage';

export function CategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const category = categorySlug ? getCategoryPageBySlug(categorySlug) : undefined;

  const tools = useMemo(
    () => (category ? getToolsByCategory(category.id) : []),
    [category]
  );

  const jsonLd = useMemo(() => {
    if (!category) return undefined;
    return [
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'All Tools', path: '/all-tools' },
        { name: category.name, path: category.path },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: category.name,
        description: category.seoDescription,
        url: `${SITE_ORIGIN}${category.path}`,
      },
    ];
  }, [category]);

  useSeo({
    title: category ? category.seoTitle : 'Category Not Found | RajClimateBox',
    description: category
      ? category.seoDescription
      : 'The requested tool category could not be found on RajClimateBox.',
    canonicalPath: category ? category.path : '/all-tools',
    noindex: !category,
    jsonLd,
  });

  if (!category) {
    return <NotFoundPage />;
  }

  const otherCategories = CATEGORY_PAGES.filter((c) => c.slug !== category.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'All Tools', to: '/all-tools' },
          { label: category.name },
        ]}
      />

      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16]">
          Category Hub · <span className="font-data">{tools.length}</span> Scientific Tools
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#163326] dark:text-[#E8F4ED]">
          {category.headline}
        </h1>
        <p className="text-base leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9]">
          {category.intro}
        </p>
      </header>

      {/* Scientific Highlights */}
      <section className="p-6 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
        <h2 className="text-base font-bold text-[#163326] dark:text-[#E8F4ED]">
          What You Can Calculate in {category.name}
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-[#4F6B5D] dark:text-[#9DB8A9]">
          {category.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#15803D] dark:text-[#84CC16] mt-0.5 shrink-0" aria-hidden="true" />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <AdsterraBanner variant="320x50" slotName="category-mobile" mobileOnly />

      {/* Tools Grid with Desktop Sidebar */}
      <section className="space-y-5">
        <h2 className="text-2xl font-bold text-[#163326] dark:text-[#E8F4ED]">
          All {category.name}
        </h2>
        <div className="flex flex-col xl:flex-row xl:items-start gap-8">
          <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {tools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
          <div className="hidden xl:block w-[196px] shrink-0 xl:sticky xl:top-24">
            <AdsterraBanner variant="160x300" slotName="category-desktop-sidebar" desktopOnly />
          </div>
        </div>
      </section>

      {/* Internal Cross-Linking: Country Editions & Other Categories (Tools-Only) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-[#D2E7DC] dark:border-[#214034]">
        <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
          <div className="flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-[#15803D] dark:text-[#84CC16]" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#163326] dark:text-[#E8F4ED]">Browse by Country Edition</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-2 gap-2.5">
            {COUNTRIES_CATALOG.map((c) => (
              <Link
                key={c.slug}
                to={c.path}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#E3F0E8] dark:border-[#1B352A] hover:border-[#15803D] dark:hover:border-[#84CC16] text-xs font-semibold text-[#163326] dark:text-[#E8F4ED] transition-colors"
              >
                <span aria-hidden="true">{c.flag}</span>
                <span className="truncate">{c.shortName}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
          <h2 className="text-base font-bold text-[#163326] dark:text-[#E8F4ED]">Explore Other Categories</h2>
          <div className="space-y-2.5">
            {otherCategories.map((other) => (
              <Link
                key={other.slug}
                to={other.path}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#E3F0E8] dark:border-[#1B352A] hover:border-[#15803D] dark:hover:border-[#84CC16] transition-colors"
              >
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED]">{other.name}</h3>
                  <p className="text-xs text-[#5A7567] dark:text-[#8AA697] mt-0.5 truncate">{other.headline}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#15803D] dark:text-[#84CC16] shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
