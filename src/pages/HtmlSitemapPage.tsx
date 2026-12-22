import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileCode2, FolderOpen, Globe2, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { getIndexableSitemapEntries } from '../seo/siteRoutes';
import { DISPLAY_CATEGORIES, getDisplayCategoryCount } from '../data/displayCategories';
import { TOOLS_CATALOG } from '../tools/toolsCatalog';
import { COUNTRIES_CATALOG } from '../data/countries';

export function HtmlSitemapPage() {
  const allEntries = useMemo(() => getIndexableSitemapEntries(), []);

  useSeo({
    title: `HTML Sitemap – ${TOOLS_CATALOG.length} Tools, 15 Categories & 10 Countries | RajClimateBox`,
    description: `Browse the complete public directory of RajClimateBox.online including ${TOOLS_CATALOG.length} working tools, 15 categories, 10 country pages, and trust pages.`,
    canonicalPath: '/sitemap',
    jsonLd: buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Sitemap', path: '/sitemap' },
    ]),
  });

  const corePages = [
    { name: 'Homepage – Weather, Climate & AQI Tools', path: '/' },
    { name: `All ${TOOLS_CATALOG.length} Climate & Environmental Tools`, path: '/all-tools' },
    { name: 'All 15 Categories', path: '/categories' },
    { name: '10 International Country Hubs', path: '/countries' },
    { name: 'Climate Insights & Global Observatory', path: '/climate-insights' },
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

      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#CBD5E1] dark:border-[#38BDF8]/20 pb-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-bold text-[#2563EB] dark:text-[#00E5FF]">
            Site Directory · <span className="font-data">{allEntries.length}</span> Canonical Public URLs
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
            RajClimateBox HTML Sitemap
          </h1>
          <p className="text-base text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
            Explore every public page, tool category, international country edition, and working tool available on RajClimateBox.online.
          </p>
        </div>

        <a
          href="/sitemap.xml"
          className="inline-flex items-center gap-2 h-11 px-4 rounded-full border border-[#CBD5E1] dark:border-[#38BDF8]/35 bg-white dark:bg-[#101B5C] text-xs font-bold text-[#2563EB] dark:text-[#FACC15] hover:border-[#2563EB] dark:hover:border-[#00E5FF] transition-colors whitespace-nowrap shrink-0"
        >
          <FileCode2 className="w-4 h-4" aria-hidden="true" />
          <span>View XML Sitemap (/sitemap.xml)</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-4">
          <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#00E5FF]">
            <Globe2 className="w-4 h-4" />
            <h2 className="font-display text-base font-bold text-[#0F172A] dark:text-white">Core Pages</h2>
          </div>
          <ul className="space-y-2.5 text-sm">
            {corePages.map((p) => (
              <li key={p.path}>
                <Link to={p.path} className="text-[#334155] dark:text-[#E2E8F0] hover:text-[#2563EB] dark:hover:text-[#00E5FF]">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 rounded-3xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-4">
          <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#00E5FF]">
            <FolderOpen className="w-4 h-4" />
            <h2 className="font-display text-base font-bold text-[#0F172A] dark:text-white">
              {DISPLAY_CATEGORIES.length} Categories
            </h2>
          </div>
          <ul className="space-y-2 text-xs">
            {DISPLAY_CATEGORIES.map((cat) => (
              <li key={cat.path} className="flex items-center justify-between gap-2">
                <Link to={cat.path} className="text-[#334155] dark:text-[#E2E8F0] hover:text-[#2563EB] dark:hover:text-[#00E5FF]">
                  {cat.name}
                </Link>
                <span className="font-data text-[#2563EB] dark:text-[#FACC15]">{getDisplayCategoryCount(cat.slug)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 rounded-3xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-4">
          <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#00E5FF]">
            <ShieldCheck className="w-4 h-4" />
            <h2 className="font-display text-base font-bold text-[#0F172A] dark:text-white">Trust &amp; Legal</h2>
          </div>
          <ul className="space-y-2.5 text-sm">
            {trustPages.map((p) => (
              <li key={p.path}>
                <Link to={p.path} className="text-[#334155] dark:text-[#E2E8F0] hover:text-[#2563EB] dark:hover:text-[#00E5FF]">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="p-6 sm:p-8 rounded-3xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-5">
        <h2 className="font-display text-xl font-extrabold text-[#0F172A] dark:text-white">
          10 International Country Hubs
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {COUNTRIES_CATALOG.map((country) => (
            <Link
              key={country.slug}
              to={country.path}
              className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#080E3B]/70 border border-[#CBD5E1] dark:border-[#38BDF8]/20 hover:border-[#2563EB] dark:hover:border-[#00E5FF] flex items-center gap-2.5"
            >
              <span className="text-xl leading-none" aria-hidden="true">{country.flag}</span>
              <span className="text-sm font-bold text-[#0F172A] dark:text-white truncate">{country.shortName}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="p-6 sm:p-8 rounded-3xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 space-y-5">
        <h2 className="font-display text-xl font-extrabold text-[#0F172A] dark:text-white">
          All {TOOLS_CATALOG.length} Interactive Tools
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5 text-sm">
          {TOOLS_CATALOG.map((tool) => (
            <Link
              key={tool.slug}
              to={tool.path}
              className="text-[#334155] dark:text-[#E2E8F0] hover:text-[#2563EB] dark:hover:text-[#00E5FF] truncate"
            >
              {tool.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
