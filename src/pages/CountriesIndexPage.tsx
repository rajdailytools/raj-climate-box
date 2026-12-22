import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COUNTRIES_CATALOG } from '../data/countries';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';

export function CountriesIndexPage() {
  useSeo({
    title: 'Explore Weather & Climate Tools by Country (10 Countries) | RajClimateBox',
    description: 'Select any of our 10 international country hubs for localized units, currency presets, live city weather search, and recommended climate tools.',
    canonicalPath: '/countries',
    jsonLd: buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Countries', path: '/countries' },
    ]),
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Countries' }]} />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#00E5FF] text-[#080E3B] shadow">
          International Coverage
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFF]">
          Explore Weather Tools by <span className="text-[#2563EB] dark:text-[#FACC15]">Country</span>
        </h1>
        <p className="text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]">
          Manually choose any of the 10 supported regions for tailored units, currency conventions, live city weather lookup, and curated tool hubs.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {COUNTRIES_CATALOG.map((country) => (
          <Link
            key={country.slug}
            to={country.path}
            className="group flex flex-col items-center text-center p-5 rounded-3xl bg-white/90 dark:bg-[#101B5C]/75 backdrop-blur-md border border-[#CBD5E1] dark:border-[#38BDF8]/25 hover:border-[#2563EB] dark:hover:border-[#00E5FF] shadow-lg hover:-translate-y-1 transition-all"
          >
            <span
              className="text-5xl leading-none mb-3 drop-shadow-md group-hover:scale-110 transition-transform"
              aria-hidden="true"
            >
              {country.flag}
            </span>
            <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
              {country.name}
            </h2>
            <p className="mt-1 text-xs font-semibold text-[#2563EB] dark:text-[#00E5FF]">
              {country.temperatureUnit} · {country.currencyCode}
            </p>
            <p className="mt-2 text-xs text-[#64748B] dark:text-[#CBD5E1]/80 line-clamp-2">
              {country.regionLabel} • {country.unitSystem}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[11px] font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#8B5CF6]">
              <span>Explore Hub</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
