import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileCode2, FolderOpen, Globe2, BookOpen, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { CATEGORY_PAGES, getIndexableSitemapEntries } from '../seo/siteRoutes';
import { getToolsByCategory } from '../tools/toolsCatalog';
import { getPublishedArticles } from '../data/climateArticles';

export function HtmlSitemapPage() {
  const allEntries = useMemo(() => getIndexableSitemapEntries(), []);
  const articles = useMemo(() => getPublishedArticles(), []);

  const jsonLd = useMemo(
    () =>
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Sitemap', path: '/sitemap' },
      ]),
    []
  );

  useSeo({
    title: 'HTML Sitemap – All Pages, Tools & Guides | RajClimateBox',
    description:
      'Browse the complete visitor sitemap of RajClimateBox.online including all 25 weather and climate tools, category hubs, scientific guides, and trust pages.',
    canonicalPath: '/sitemap',
    jsonLd,
  });

  const corePages = [
    { name: 'Homepage – Live Weather & Climate Hub', path: '/' },
    { name: 'All 25 Weather, Climate & Environmental Tools', path: '/all-tools' },
    { name: 'Climate Insights & Global Observatory', path: '/climate-insights' },
    { name: 'Weather & Climate Guides', path: '/guides' },
  ];

  const trustPages = [
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Terms and Conditions', path: '/terms-and-conditions' },
    { name: 'Scientific & Weather Disclaimer', path: '/disclaimer' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'HTML Sitemap' }]} />

      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DFEBEB] dark:border-[#1E3F4F] pb-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">
            Site Directory · <span className="font-data">{allEntries.length}</span> Public URLs
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172C35] dark:text-[#EAF5F6]">
            RajClimateBox HTML Sitemap
          </h1>
          <p className="text-base text-[#556B73] dark:text-[#9BB5BF] leading-relaxed">
            Explore every public page, category hub, interactive tool, and published climate guide available on RajClimateBox.online.
          </p>
        </div>

        <a
          href="/sitemap.xml"
          className="inline-flex items-center gap-2 h-11 px-4 rounded-xl border border-[#DFEBEB] dark:border-[#1E3F4F] bg-white dark:bg-[#102B37] text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:border-[#087F8C] dark:hover:border-[#65C7A5] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <FileCode2 className="w-4 h-4" aria-hidden="true" />
          <span>View XML Sitemap (/sitemap.xml)</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </header>

      {/* Core & Category Sections */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
          <div className="flex items-center gap-2 text-[#087F8C] dark:text-[#65C7A5]">
            <Globe2 className="w-4 h-4" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#172C35] dark:text-[#EAF5F6]">Core Pages</h2>
          </div>
          <ul className="space-y-2.5 text-sm">
            {corePages.map((p) => (
              <li key={p.path}>
                <Link
                  to={p.path}
                  className="text-[#172C35] dark:text-[#D9ECEF] hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
          <div className="flex items-center gap-2 text-[#087F8C] dark:text-[#65C7A5]">
            <FolderOpen className="w-4 h-4" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#172C35] dark:text-[#EAF5F6]">Tool Categories</h2>
          </div>
          <ul className="space-y-2.5 text-sm">
            {CATEGORY_PAGES.map((cat) => (
              <li key={cat.path}>
                <Link
                  to={cat.path}
                  className="text-[#172C35] dark:text-[#D9ECEF] hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
          <div className="flex items-center gap-2 text-[#087F8C] dark:text-[#65C7A5]">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#172C35] dark:text-[#EAF5F6]">Trust & Legal Pages</h2>
          </div>
          <ul className="space-y-2.5 text-sm">
            {trustPages.map((p) => (
              <li key={p.path}>
                <Link
                  to={p.path}
                  className="text-[#172C35] dark:text-[#D9ECEF] hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* All 25 Tools Grouped by Category */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[#172C35] dark:text-[#EAF5F6]">
            All 25 Weather, Climate & Environmental Tools
          </h2>
          <p className="text-sm text-[#556B73] dark:text-[#9BB5BF]">
            Every tool has a dedicated canonical page with working formulas, examples, and data citations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CATEGORY_PAGES.map((cat) => {
            const tools = getToolsByCategory(cat.id);
            return (
              <div
                key={cat.id}
                className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4"
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EDF5F5] dark:border-[#183847]">
                  <h3 className="text-base font-bold text-[#172C35] dark:text-[#EAF5F6]">
                    <Link to={cat.path} className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">
                      {cat.name}
                    </Link>
                  </h3>
                  <span className="text-xs font-data text-[#556B73] dark:text-[#8DA9B3]">
                    {tools.length} tools
                  </span>
                </div>
                <ul className="space-y-2.5 text-sm">
                  {tools.map((tool) => (
                    <li key={tool.slug} className="flex items-baseline justify-between gap-3">
                      <Link
                        to={tool.path}
                        className="font-medium text-[#172C35] dark:text-[#D9ECEF] hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors"
                      >
                        {tool.name}
                      </Link>
                      <span className="text-xs font-data text-[#71838A] dark:text-[#7E9BA5] hidden sm:inline">
                        {tool.path}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Published Climate Articles & Guides */}
      <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-5">
        <div className="flex items-center gap-2 text-[#087F8C] dark:text-[#65C7A5]">
          <BookOpen className="w-5 h-5" aria-hidden="true" />
          <h2 className="text-xl font-bold text-[#172C35] dark:text-[#EAF5F6]">
            Published Climate Articles & Educational Guides
          </h2>
        </div>
        <ul className="divide-y divide-[#EDF5F5] dark:divide-[#183847]">
          {articles.map((article) => (
            <li key={article.slug} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <Link
                  to={article.path}
                  className="text-sm sm:text-base font-semibold text-[#172C35] dark:text-[#EAF5F6] hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors"
                >
                  {article.title}
                </Link>
                <p className="text-xs text-[#556B73] dark:text-[#8DA9B3] mt-0.5">
                  {article.category} · {article.readTime} · Updated {article.updatedAt}
                </p>
              </div>
              <Link
                to={article.path}
                className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline whitespace-nowrap shrink-0"
              >
                Read Guide
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
