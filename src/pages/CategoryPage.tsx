import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolCard } from '../components/ToolCard';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { CATEGORY_PAGES, getCategoryPageBySlug, SITE_ORIGIN } from '../seo/siteRoutes';
import { getToolsByCategory } from '../tools/toolsCatalog';
import { getPublishedArticles } from '../data/climateArticles';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { NotFoundPage } from './NotFoundPage';

export function CategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const category = categorySlug ? getCategoryPageBySlug(categorySlug) : undefined;

  const tools = useMemo(
    () => (category ? getToolsByCategory(category.id) : []),
    [category]
  );

  const relatedGuides = useMemo(() => getPublishedArticles().slice(0, 3), []);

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
        <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">
          Category Hub · <span className="font-data">{tools.length}</span> Scientific Tools
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172C35] dark:text-[#EAF5F6]">
          {category.headline}
        </h1>
        <p className="text-base leading-relaxed text-[#556B73] dark:text-[#9BB5BF]">
          {category.intro}
        </p>
      </header>

      {/* Scientific Highlights */}
      <section className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
        <h2 className="text-base font-bold text-[#172C35] dark:text-[#EAF5F6]">
          What You Can Analyze in {category.name}
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-[#556B73] dark:text-[#9BB5BF]">
          {category.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#087F8C] dark:text-[#65C7A5] mt-0.5 shrink-0" aria-hidden="true" />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <AdsterraBanner variant="320x50" slotName="category-mobile" mobileOnly />

      {/* Tools Grid with Desktop Sidebar */}
      <section className="space-y-5">
        <h2 className="text-2xl font-bold text-[#172C35] dark:text-[#EAF5F6]">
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

      {/* Internal Cross-Linking: Related Guides & Other Categories */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-[#DFEBEB] dark:border-[#1E3F4F]">
        <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#172C35] dark:text-[#EAF5F6]">Related Climate Guides</h2>
            <Link to="/guides" className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline">
              All Guides
            </Link>
          </div>
          <ul className="space-y-3 text-sm">
            {relatedGuides.map((g) => (
              <li key={g.slug}>
                <Link
                  to={g.path}
                  className="font-medium text-[#172C35] dark:text-[#EAF5F6] hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors"
                >
                  {g.title}
                </Link>
                <p className="text-xs text-[#556B73] dark:text-[#8DA9B3] mt-0.5">{g.category} · {g.readTime}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
          <h2 className="text-base font-bold text-[#172C35] dark:text-[#EAF5F6]">Explore Other Categories</h2>
          <div className="space-y-3">
            {otherCategories.map((other) => (
              <Link
                key={other.slug}
                to={other.path}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F4FAFA] dark:bg-[#091D27] border border-[#E5F0F0] dark:border-[#183847] hover:border-[#087F8C] dark:hover:border-[#65C7A5] transition-colors"
              >
                <div>
                  <h3 className="text-sm font-semibold text-[#172C35] dark:text-[#EAF5F6]">{other.name}</h3>
                  <p className="text-xs text-[#556B73] dark:text-[#8DA9B3] mt-0.5 line-clamp-1">{other.headline}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#087F8C] dark:text-[#65C7A5] shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
