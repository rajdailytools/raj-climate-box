import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Bookmark, BookmarkCheck, Globe2, Info, Ruler } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolCard } from '../components/ToolCard';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import {
  COUNTRIES_CATALOG,
  getCountryBySlug,
  getSavedCountrySlug,
  saveCountrySlug,
} from '../data/countries';
import { getToolBySlug, TOOL_CATEGORIES } from '../tools/toolsCatalog';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { CATEGORY_PAGES, SITE_ORIGIN } from '../seo/siteRoutes';
import { NotFoundPage } from './NotFoundPage';

export function CountryPage() {
  const { countrySlug } = useParams<{ countrySlug: string }>();
  const country = countrySlug ? getCountryBySlug(countrySlug) : undefined;
  const [savedSlug, setSavedSlug] = useState(() => getSavedCountrySlug());

  const isPreferred = Boolean(country && savedSlug === country.slug);

  const recommendedTools = useMemo(() => {
    if (!country) return [];
    return country.recommendedToolSlugs
      .map((slug) => getToolBySlug(slug))
      .filter((t): t is NonNullable<typeof t> => Boolean(t));
  }, [country]);

  const jsonLd = useMemo(() => {
    if (!country) return undefined;
    return [
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Countries', path: '/#countries' },
        { name: country.name, path: country.path },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${country.name} Climate & Environmental Tools`,
        description: country.seoDescription,
        url: `${SITE_ORIGIN}${country.path}`,
      },
    ];
  }, [country]);

  useSeo({
    title: country ? country.seoTitle : 'Country Not Found | RajClimateBox',
    description: country
      ? country.seoDescription
      : 'The requested country page could not be found on RajClimateBox.',
    canonicalPath: country ? country.path : '/all-tools',
    noindex: !country,
    jsonLd,
  });

  if (!country) {
    return <NotFoundPage />;
  }

  const otherCountries = COUNTRIES_CATALOG.filter((c) => c.slug !== country.slug);

  const handleTogglePreference = () => {
    if (isPreferred) {
      saveCountrySlug(null);
      setSavedSlug(null);
    } else {
      saveCountrySlug(country.slug);
      setSavedSlug(country.slug);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Countries', to: '/#countries' },
          { label: `${country.flag} ${country.name}` },
        ]}
      />

      {/* Country Hero Header */}
      <header className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="text-4xl leading-none" role="img" aria-label={`${country.name} flag`}>
                {country.flag}
              </span>
              <div>
                <p className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16]">
                  International Edition · {country.regionLabel}
                </p>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#163326] dark:text-[#E8F4ED]">
                  {country.name} Climate & Environmental Tools
                </h1>
              </div>
            </div>
            <p className="text-base leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9]">
              {country.overview}
            </p>
          </div>

          <div className="flex flex-wrap md:flex-col gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleTogglePreference}
              className={`inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                isPreferred
                  ? 'bg-[#15803D] text-white hover:bg-[#166534]'
                  : 'bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-[#163326] dark:text-[#E8F4ED] hover:border-[#15803D]'
              }`}
            >
              {isPreferred ? (
                <>
                  <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Saved as Preferred</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4" aria-hidden="true" />
                  <span>Set as Preferred Country</span>
                </>
              )}
            </button>
            <Link
              to={`/all-tools?country=${country.slug}`}
              className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl border border-[#D2E7DC] dark:border-[#214034] text-xs font-semibold text-[#15803D] dark:text-[#84CC16] hover:border-[#15803D] transition-colors whitespace-nowrap"
            >
              <span>Filter All Tools</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Unit Conventions & Terminology */}
        <div className="pt-5 border-t border-[#E3F0E8] dark:border-[#1B352A] grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="space-y-1">
            <p className="text-[11px] font-medium text-[#5A7567] dark:text-[#8AA697] flex items-center gap-1">
              <Ruler className="w-3.5 h-3.5 text-[#15803D] dark:text-[#84CC16]" aria-hidden="true" />
              Unit System
            </p>
            <p className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED]">{country.unitSystem}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[11px] font-medium text-[#5A7567] dark:text-[#8AA697]">Temperature</p>
            <p className="text-sm font-semibold font-data text-[#163326] dark:text-[#E8F4ED]">{country.temperatureUnit}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[11px] font-medium text-[#5A7567] dark:text-[#8AA697]">Distance & Volume</p>
            <p className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED]">
              {country.distanceUnit} · {country.volumeUnit}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[11px] font-medium text-[#5A7567] dark:text-[#8AA697]">Currency Code</p>
            <p className="text-sm font-semibold font-data text-[#163326] dark:text-[#E8F4ED]">
              {country.currencySymbol} ({country.currencyCode})
            </p>
          </div>
        </div>

        <p className="text-xs text-[#4F6B5D] dark:text-[#9DB8A9]">
          {country.terminologyNote}
        </p>
      </header>

      {/* Scientific Transparency Notice */}
      <section className="p-4 sm:p-5 rounded-xl bg-[#EAF5EE] dark:bg-[#10221A] border border-[#C6E2D2] dark:border-[#214034] flex items-start gap-3">
        <Info className="w-4 h-4 text-[#15803D] dark:text-[#84CC16] mt-0.5 shrink-0" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-[#163326] dark:text-[#D5EAE0] leading-relaxed">
          <strong>Scientific Transparency:</strong> Selecting {country.name} highlights tools relevant to local unit conventions and everyday terminology without forcing geolocation or redirects. RajClimateBox does not fabricate country-specific electricity grid emission factors, climate statistics, or policies—every carbon and utility calculator lets you enter custom local factors or tariffs directly.
        </p>
      </section>

      <AdsterraBanner variant="320x50" slotName={`country-${country.slug}-mobile`} mobileOnly />

      {/* Recommended Tools for Country with Desktop Sidebar */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16]">
              Curated Toolkit · <span className="font-data">{recommendedTools.length}</span> Tools
            </p>
            <h2 className="text-2xl font-bold text-[#163326] dark:text-[#E8F4ED]">
              Recommended Tools for {country.name}
            </h2>
          </div>
          <Link
            to="/all-tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#84CC16] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Browse All Tools</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex flex-col xl:flex-row xl:items-start gap-8">
          <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {recommendedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
          <div className="hidden xl:block w-[196px] shrink-0 xl:sticky xl:top-24">
            <AdsterraBanner variant="160x300" slotName={`country-${country.slug}-desktop-sidebar`} desktopOnly />
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#163326] dark:text-[#E8F4ED]">
          Explore All 5 Climate Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {CATEGORY_PAGES.map((cat) => {
            const meta = TOOL_CATEGORIES.find((c) => c.id === cat.id);
            return (
              <Link
                key={cat.slug}
                to={cat.path}
                className="p-4 rounded-xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] hover:border-[#15803D] dark:hover:border-[#84CC16] transition-colors flex flex-col justify-between gap-2"
              >
                <span className="text-sm font-bold text-[#163326] dark:text-[#E8F4ED]">{meta?.shortName ?? cat.name}</span>
                <span className="text-xs font-data text-[#15803D] dark:text-[#84CC16]">{meta?.count ?? 0} tools</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Other 9 Countries Cross-Links */}
      <section className="space-y-4 pt-6 border-t border-[#D2E7DC] dark:border-[#214034]">
        <div className="flex items-center gap-2">
          <Globe2 className="w-5 h-5 text-[#15803D] dark:text-[#84CC16]" aria-hidden="true" />
          <h2 className="text-xl font-bold text-[#163326] dark:text-[#E8F4ED]">
            Explore Other Countries
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {otherCountries.map((other) => (
            <Link
              key={other.slug}
              to={other.path}
              className="px-4 py-3 rounded-xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] hover:border-[#15803D] dark:hover:border-[#84CC16] transition-colors flex items-center gap-2.5"
            >
              <span className="text-xl leading-none" role="img" aria-label={`${other.name} flag`}>
                {other.flag}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED] truncate">{other.shortName}</p>
                <p className="text-[11px] text-[#5A7567] dark:text-[#8AA697] truncate">{other.currencyCode}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
