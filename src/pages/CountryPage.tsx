import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, CloudSun, Loader2, MapPin, Search, X } from 'lucide-react';
import {
  COUNTRIES_CATALOG,
  getCountryBySlug,
  saveCountrySlug,
} from '../data/countries';
import { TOOLS_CATALOG, type ToolDefinition } from '../tools/toolsCatalog';
import {
  DISPLAY_CATEGORIES,
  getDisplayCategoryCount,
} from '../data/displayCategories';
import {
  fetchLiveWeather,
  searchLocations,
  type GeoLocation,
  type LiveWeatherData,
} from '../services/weatherApi';
import { CategoryOrb } from '../components/CategoryOrb';
import { ToolOrbCard } from '../components/ToolOrbCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { NotFoundPage } from './NotFoundPage';

const DEFAULT_CITIES: Record<string, string> = {
  india: 'New Delhi',
  usa: 'New York',
  uk: 'London',
  canada: 'Toronto',
  australia: 'Sydney',
  germany: 'Berlin',
  france: 'Paris',
  uae: 'Dubai',
  singapore: 'Singapore',
  japan: 'Tokyo',
};

export function CountryPage() {
  const { countrySlug } = useParams<{ countrySlug: string }>();
  const country = countrySlug ? getCountryBySlug(countrySlug) : undefined;

  const [toolQuery, setToolQuery] = useState('');
  const [catFilter, setCatFilter] = useState<string>('all');
  const [preferredSaved, setPreferredSaved] = useState(false);

  // Live weather quick lookup state
  const [cityInput, setCityInput] = useState('');
  const [cityLoading, setCityLoading] = useState(false);
  const [cityError, setCityError] = useState<string | null>(null);
  const [liveWeather, setLiveWeather] = useState<LiveWeatherData | null>(null);
  const [activeLoc, setActiveLoc] = useState<GeoLocation | null>(null);

  const recommendedTools = useMemo(() => {
    if (!country) return [];
    const map = new Map(TOOLS_CATALOG.map((t) => [t.slug, t]));
    return country.recommendedToolSlugs
      .map((s) => map.get(s))
      .filter((t): t is ToolDefinition => Boolean(t));
  }, [country]);

  const filteredTools = useMemo(() => {
    const q = toolQuery.trim().toLowerCase();
    return recommendedTools.filter((t) => {
      if (catFilter !== 'all') {
        const dc = DISPLAY_CATEGORIES.find((c) => c.slug === catFilter);
        if (dc && !dc.toolSlugs.includes(t.slug)) return false;
      }
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [recommendedTools, toolQuery, catFilter]);

  const jsonLd = useMemo(() => {
    if (!country) return undefined;
    return buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Countries', path: '/countries' },
      { name: country.name, path: country.path },
    ]);
  }, [country]);

  useSeo({
    title: country ? country.seoTitle : 'Country Not Found | RajClimateBox',
    description: country ? country.seoDescription : 'Explore 10 international country hubs on RajClimateBox.',
    canonicalPath: country ? country.path : '/countries',
    noindex: !country,
    jsonLd,
  });

  if (!country) {
    return <NotFoundPage />;
  }

  const handleCityLookup = async (e?: React.FormEvent, presetCity?: string) => {
    if (e) e.preventDefault();
    const target = (presetCity ?? cityInput).trim() || DEFAULT_CITIES[country.slug] || country.name;
    setCityLoading(true);
    setCityError(null);
    try {
      const results = await searchLocations(target);
      if (!results.length) {
        setCityError(`No matching location found for “${target}”.`);
        setCityLoading(false);
        return;
      }
      const loc = results[0];
      const data = await fetchLiveWeather(loc);
      setActiveLoc(loc);
      setLiveWeather(data);
    } catch {
      setCityError('Unable to reach Open-Meteo right now. Please try again.');
    } finally {
      setCityLoading(false);
    }
  };

  const handleSavePreference = () => {
    saveCountrySlug(country.slug);
    setPreferredSaved(true);
    setTimeout(() => setPreferredSaved(false), 2500);
  };

  const useFahrenheit = country.temperatureUnit.includes('°F');
  const displayTemp = (c: number) =>
    useFahrenheit ? `${((c * 9) / 5 + 32).toFixed(1)} °F` : `${c.toFixed(1)} °C`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Countries', to: '/countries' },
          { label: country.name },
        ]}
      />

      {/* Country Hero Banner */}
      <header className="relative overflow-hidden rounded-[2rem] p-6 sm:p-9 bg-white/92 dark:bg-[#101B5C]/80 backdrop-blur-md border border-[#CBD5E1] dark:border-[#38BDF8]/30 shadow-xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 sm:gap-5">
            <span className="text-5xl sm:text-6xl leading-none drop-shadow-md shrink-0" aria-hidden="true">
              {country.flag}
            </span>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-[#00E5FF] text-[#080E3B]">
                  {country.regionLabel}
                </span>
                <span className="text-xs font-bold text-[#2563EB] dark:text-[#FACC15]">
                  {country.unitSystem} · {country.currencyCode}
                </span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFF]">
                {country.name} Weather &amp; Climate Tools
              </h1>
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1] max-w-2xl leading-relaxed">
                {country.overview}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSavePreference}
            className="self-start lg:self-center inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] shadow-md hover:brightness-110 transition cursor-pointer shrink-0"
          >
            {preferredSaved ? <Check className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
            <span>{preferredSaved ? 'Preferred Region Saved' : `Set ${country.shortName} as Preferred`}</span>
          </button>
        </div>

        {/* Unit / Regional Specs Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t border-[#CBD5E1]/70 dark:border-[#38BDF8]/20 text-xs">
          <div className="p-3 rounded-2xl bg-[#F8FAFC] dark:bg-[#080E3B]/65 border border-[#CBD5E1]/60 dark:border-white/10">
            <span className="block text-[#64748B] dark:text-[#94A3B8]">Temperature</span>
            <strong className="font-bold text-[#0F172A] dark:text-white">{country.temperatureUnit}</strong>
          </div>
          <div className="p-3 rounded-2xl bg-[#F8FAFC] dark:bg-[#080E3B]/65 border border-[#CBD5E1]/60 dark:border-white/10">
            <span className="block text-[#64748B] dark:text-[#94A3B8]">Distance</span>
            <strong className="font-bold text-[#0F172A] dark:text-white">{country.distanceUnit}</strong>
          </div>
          <div className="p-3 rounded-2xl bg-[#F8FAFC] dark:bg-[#080E3B]/65 border border-[#CBD5E1]/60 dark:border-white/10">
            <span className="block text-[#64748B] dark:text-[#94A3B8]">Volume</span>
            <strong className="font-bold text-[#0F172A] dark:text-white">{country.volumeUnit}</strong>
          </div>
          <div className="p-3 rounded-2xl bg-[#F8FAFC] dark:bg-[#080E3B]/65 border border-[#CBD5E1]/60 dark:border-white/10">
            <span className="block text-[#64748B] dark:text-[#94A3B8]">Currency</span>
            <strong className="font-bold text-[#0F172A] dark:text-white">{country.currencySymbol} ({country.currencyCode})</strong>
          </div>
        </div>
      </header>

      {/* Live City Weather Search Widget */}
      <section className="rounded-3xl p-5 sm:p-6 bg-gradient-to-r from-[#1E3A8A]/95 via-[#2563EB]/92 to-[#7C3AED]/92 border border-[#38BDF8]/40 text-white shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FACC15]">
              <CloudSun className="w-4 h-4" />
              <span>Live Weather Lookup ({country.name})</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold">
              Check real-time weather in any {country.shortName} city
            </h2>
          </div>

          <form onSubmit={handleCityLookup} className="flex items-center gap-2 w-full md:w-auto">
            <input
              type="text"
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
              placeholder={`e.g. ${DEFAULT_CITIES[country.slug] || country.name}`}
              aria-label={`Search city weather in ${country.name}`}
              className="flex-1 md:w-64 px-4 py-2.5 rounded-full bg-white text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
            />
            <button
              type="submit"
              disabled={cityLoading}
              className="px-5 py-2.5 rounded-full text-xs font-extrabold text-[#080E3B] bg-[#FACC15] hover:brightness-105 transition inline-flex items-center gap-1.5 cursor-pointer shrink-0 disabled:opacity-70"
            >
              {cityLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              <span>Check</span>
            </button>
          </form>
        </div>

        {cityError && (
          <p className="text-xs font-semibold text-amber-200 bg-black/25 rounded-xl px-3 py-2">
            {cityError}
          </p>
        )}

        {liveWeather && activeLoc && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25">
              <p className="text-[11px] font-semibold text-white/80 truncate">
                {activeLoc.name}{activeLoc.country ? `, ${activeLoc.country}` : ''}
              </p>
              <p className="font-display text-2xl font-extrabold">{displayTemp(liveWeather.temperatureC)}</p>
              <p className="text-[11px] text-white/85">{liveWeather.conditionLabel}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25">
              <p className="text-[11px] font-semibold text-white/80">Feels Like</p>
              <p className="font-display text-2xl font-extrabold">{displayTemp(liveWeather.feelsLikeC)}</p>
              <p className="text-[11px] text-white/85">Humidity {liveWeather.humidity}%</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25">
              <p className="text-[11px] font-semibold text-white/80">Wind Speed</p>
              <p className="font-display text-2xl font-extrabold">{liveWeather.windSpeedKmh.toFixed(0)} km/h</p>
              <p className="text-[11px] text-white/85">Pressure {liveWeather.pressureHpa.toFixed(0)} hPa</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex flex-col justify-between">
              <p className="text-[11px] font-semibold text-white/80">Source: Open-Meteo</p>
              <Link
                to="/tools/live-weather"
                className="inline-flex items-center gap-1 text-xs font-extrabold text-[#FACC15] hover:underline"
              >
                <span>Full Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Circular Category Icons Strip */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white">
            Popular Categories for {country.shortName}
          </h2>
          <Link to="/categories" className="text-xs font-bold text-[#2563EB] dark:text-[#00E5FF] hover:underline">
            All 15 Categories →
          </Link>
        </div>
        <div className="flex items-end gap-4 overflow-x-auto no-scrollbar pb-2">
          {DISPLAY_CATEGORIES.slice(0, 8).map((cat) => (
            <CategoryOrb key={cat.slug} category={cat} toolCount={getDisplayCategoryCount(cat.slug)} compact />
          ))}
        </div>
      </section>

      {/* Search & Filter + Circular Tool Orbs */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white">
            Recommended Tools for {country.name}
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 dark:bg-[#101B5C]/85 border border-[#CBD5E1] dark:border-[#38BDF8]/30">
              <Search className="w-4 h-4 text-[#2563EB] dark:text-[#00E5FF]" />
              <input
                type="text"
                value={toolQuery}
                onChange={(e) => setToolQuery(e.target.value)}
                placeholder="Filter tools..."
                aria-label="Filter country tools"
                className="bg-transparent text-xs text-[#0F172A] dark:text-white placeholder:text-[#64748B] focus:outline-none w-36 sm:w-44"
              />
              {toolQuery && (
                <button type="button" onClick={() => setToolQuery('')} className="cursor-pointer">
                  <X className="w-3.5 h-3.5 text-[#64748B]" />
                </button>
              )}
            </div>

            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              aria-label="Filter by category"
              className="px-3 py-2 rounded-full text-xs font-bold bg-white/95 dark:bg-[#101B5C]/85 border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-[#0F172A] dark:text-white"
            >
              <option value="all">All Categories</option>
              {DISPLAY_CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>{c.shortName}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredTools.map((tool) => (
            <ToolOrbCard key={tool.slug} tool={tool} />
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="rounded-3xl p-8 text-center bg-white/85 dark:bg-[#101B5C]/70 border border-[#CBD5E1] dark:border-[#38BDF8]/25">
            <p className="text-sm font-bold text-[#0F172A] dark:text-white">No tools matched those filters.</p>
            <button
              type="button"
              onClick={() => {
                setToolQuery('');
                setCatFilter('all');
              }}
              className="mt-3 px-4 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      <AdsterraBanner variant="320x50" slotName="country-mobile-bottom" mobileOnly />

      {/* Manual Country Switcher */}
      <section className="space-y-3 pt-4 border-t border-[#CBD5E1]/70 dark:border-[#38BDF8]/18">
        <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
          Switch Country Edition
        </h2>
        <div className="grid grid-cols-5 lg:grid-cols-10 gap-2">
          {COUNTRIES_CATALOG.map((c) => {
            const active = c.slug === country.slug;
            return (
              <Link
                key={c.slug}
                to={c.path}
                className={`flex flex-col items-center gap-1 p-2.5 rounded-2xl border transition-all ${
                  active
                    ? 'bg-gradient-to-br from-[#2563EB]/20 to-[#8B5CF6]/20 border-[#2563EB] dark:border-[#00E5FF] shadow-md'
                    : 'bg-white/80 dark:bg-[#101B5C]/65 border-[#CBD5E1] dark:border-[#38BDF8]/20 hover:border-[#2563EB] dark:hover:border-[#00E5FF]'
                }`}
              >
                <span className="text-2xl leading-none" aria-hidden="true">{c.flag}</span>
                <span className="text-[10.5px] font-bold text-[#0F172A] dark:text-white truncate max-w-full">
                  {c.shortName}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
