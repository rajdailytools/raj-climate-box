import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileCode2, FolderOpen, Globe2, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { CATEGORY_PAGES, getIndexableSitemapEntries } from '../seo/siteRoutes';
import { getToolsByCategory, TOOLS_CATALOG } from '../tools/toolsCatalog';
import { COUNTRIES_CATALOG } from '../data/countries';

export function HtmlSitemapPage() {
  const allEntries = useMemo(() => getIndexableSitemapEntries(), []);

  const jsonLd = useMemo(
    () =>
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Sitemap', path: '/sitemap' },
      ]),
    []
  );

  useSeo({
    title: `HTML Sitemap – All ${TOOLS_CATALOG.length} Tools & 10 Country Pages | RajClimateBox`,
    description: `Browse the complete visitor sitemap of RajClimateBox.online including all ${TOOLS_CATALOG.length} climate, weather, carbon, energy, and water tools, 5 categories, 10 country pages, and trust pages.`,
    canonicalPath: '/sitemap',
    jsonLd,
  });

  const corePages = [
    { name: 'Homepage – Free Climate & Environmental Tools', path: '/' },
    { name: `All ${TOOLS_CATALOG.length} Climate, Weather & Sustainability Tools`, path: '/all-tools' },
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

      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D2E7DC] dark:border-[#214034] pb-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16]">
            Site Directory · <span className="font-data">{allEntries.length}</span> Public URLs
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#163326] dark:text-[#E8F4ED]">
            RajClimateBox HTML Sitemap
          </h1>
          <p className="text-base text-[#4F6B5D] dark:text-[#9DB8A9] leading-relaxed">
            Explore every public page, tool category, international country edition, and interactive calculator available on RajClimateBox.online.
          </p>
        </div>

        <a
          href="/sitemap.xml"
          className="inline-flex items-center gap-2 h-11 px-4 rounded-xl border border-[#D2E7DC] dark:border-[#214034] bg-white dark:bg-[#12261E] text-xs font-semibold text-[#15803D] dark:text-[#84CC16] hover:border-[#15803D] dark:hover:border-[#84CC16] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <FileCode2 className="w-4 h-4" aria-hidden="true" />
          <span>View XML Sitemap (/sitemap.xml)</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </header>

      {/* Core, Category & Trust Sections */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
          <div className="flex items-center gap-2 text-[#15803D] dark:text-[#84CC16]">
            <Globe2 className="w-4 h-4" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#163326] dark:text-[#E8F4ED]">Core Pages</h2>
          </div>
          <ul className="space-y-2.5 text-sm">
            {corePages.map((p) => (
              <li key={p.path}>
                <Link
                  to={p.path}
                  className="text-[#163326] dark:text-[#D5EAE0] hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
          <div className="flex items-center gap-2 text-[#15803D] dark:text-[#84CC16]">
            <FolderOpen className="w-4 h-4" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#163326] dark:text-[#E8F4ED]">5 Tool Categories</h2>
          </div>
          <ul className="space-y-2.5 text-sm">
            {CATEGORY_PAGES.map((cat) => (
              <li key={cat.path}>
                <Link
                  to={cat.path}
                  className="text-[#163326] dark:text-[#D5EAE0] hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
          <div className="flex items-center gap-2 text-[#15803D] dark:text-[#84CC16]">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#163326] dark:text-[#E8F4ED]">Trust & Legal Pages</h2>
          </div>
          <ul className="space-y-2.5 text-sm">
            {trustPages.map((p) => (
              <li key={p.path}>
                <Link
                  to={p.path}
                  className="text-[#163326] dark:text-[#D5EAE0] hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10 International Country Pages */}
      <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-5">
        <div className="flex items-center gap-2 text-[#15803D] dark:text-[#84CC16]">
          <Globe2 className="w-5 h-5" aria-hidden="true" />
          <h2 className="text-xl font-bold text-[#163326] dark:text-[#E8F4ED]">
            10 International Country Editions
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {COUNTRIES_CATALOG.map((country) => (
            <Link
              key={country.slug}
              to={country.path}
              className="p-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#E3F0E8] dark:border-[#1B352A] hover:border-[#15803D] dark:hover:border-[#84CC16] transition-colors flex items-center gap-2.5"
            >
              <span className="text-xl leading-none" aria-hidden="true">{country.flag}</span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED] truncate">{country.shortName}</p>
                <p className="text-[11px] font-data text-[#5A7567] dark:text-[#8AA697] truncate">{country.path}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* All Tools Grouped by Category */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[#163326] dark:text-[#E8F4ED]">
            All {TOOLS_CATALOG.length} Climate, Weather & Environmental Tools
          </h2>
          <p className="text-sm text-[#4F6B5D] dark:text-[#9DB8A9]">
            Every tool has a dedicated canonical page with working formulas, examples, editable factors where applicable, and data citations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CATEGORY_PAGES.map((cat) => {
            const tools = getToolsByCategory(cat.id);
            return (
              <div
                key={cat.id}
                className="p-6 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-4"
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E3F0E8] dark:border-[#1B352A]">
                  <h3 className="text-base font-bold text-[#163326] dark:text-[#E8F4ED]">
                    <Link to={cat.path} className="hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors">
                      {cat.name}
                    </Link>
                  </h3>
                  <span className="text-xs font-data text-[#5A7567] dark:text-[#8AA697]">
                    {tools.length} tools
                  </span>
                </div>
                <ul className="space-y-2.5 text-sm">
                  {tools.map((tool) => (
                    <li key={tool.slug} className="flex items-baseline justify-between gap-3">
                      <Link
                        to={tool.path}
                        className="font-medium text-[#163326] dark:text-[#D5EAE0] hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors"
                      >
                        {tool.name}
                      </Link>
                      <span className="text-xs font-data text-[#6B8778] dark:text-[#7E9B8C] hidden sm:inline truncate">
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
    </div>
  );
}
