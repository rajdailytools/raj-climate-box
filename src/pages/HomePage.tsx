import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  CloudSun,
  Gauge,
  Globe2,
  Leaf,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  Sunrise,
  Wind,
  X,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { SITE_MEDIA } from '../assets/media';
import { ResilientImage } from '../components/ResilientImage';
import { LiveWeatherDashboard } from '../components/LiveWeatherDashboard';
import { GlobalClimateMap } from '../components/GlobalClimateMap';
import { ToolCard, ToolIcon } from '../components/ToolCard';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { AdsterraNativeBanner } from '../components/ads/AdsterraNativeBanner';
import { useWeather, formatTemp, formatWind } from '../hooks/useWeather';
import { useSeo } from '../hooks/useSeo';
import { DEFAULT_LOCATIONS } from '../services/weatherApi';
import {
  CLIMATE_DATA_CITATIONS,
  NASA_GISTEMP_SERIES,
  NOAA_CO2_SERIES,
} from '../services/climateData';
import {
  getToolsByCategory,
  TOOL_CATEGORIES,
  ToolCategoryId,
  TOOLS_CATALOG,
} from '../tools/toolsCatalog';
import { COUNTRIES_CATALOG } from '../data/countries';
import { CATEGORY_PAGES } from '../seo/siteRoutes';
import { classifyUvIndex } from '../utils/calculations';

const HOMEPAGE_FAQS = [
  {
    q: 'Are all tools on RajClimateBox free to use without an account?',
    a: 'Yes. All 49 climate, temperature, carbon footprint, energy, water, recycling, and live weather tools run directly in your browser with no sign-up, subscription, or API key required.',
  },
  {
    q: 'Where does RajClimateBox get its live weather and climate data?',
    a: 'Live weather observations, 7-day forecasts, UV curves, and global station map readings are fetched directly from the Open-Meteo meteorological API. Long-term planetary charts cite published NASA GISS GISTEMP v4, NOAA Mauna Loa CO₂, and CSIRO/NASA sea level datasets with clear labels separating historical archives from live data.',
  },
  {
    q: 'Do the carbon and recycling calculators use fixed hidden country assumptions?',
    a: 'No. Every carbon footprint, travel, electricity, business, and recycling calculator exposes editable emission factor fields so you can enter official factors disclosed by your local utility or regional agency. Illustrative sample defaults are transparently labelled.',
  },
  {
    q: 'Do country pages automatically redirect or track my location?',
    a: 'Never. All 10 country pages (India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore, and Japan) are manually selected by you. You can optionally save a preferred country in your browser storage and clear it anytime.',
  },
  {
    q: 'Who operates RajClimateBox?',
    a: 'RajClimateBox (rajclimatebox.online) is part of the RajToolBox Network, founded and owned by Raj Singh Sengar. It is a dedicated tools-only platform focused on clarity, scientific honesty, and practical everyday utility.',
  },
];

export function HomePage() {
  useSeo({
    title: 'RajClimateBox – Free Climate & Environmental Tools | Understand Climate. Measure Impact. Act Smarter.',
    description:
      'Use 49 free climate, weather, carbon footprint, energy, water, recycling, and temperature calculators across 10 countries. Explore live weather and NASA/NOAA records on RajClimateBox.',
    canonicalPath: '/',
  });

  const navigate = useNavigate();
  const weatherState = useWeather(DEFAULT_LOCATIONS[0]);
  const { weather, unit } = weatherState;

  const [heroQuery, setHeroQuery] = useState('');
  const [heroSearchFocused, setHeroSearchFocused] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ToolCategoryId>('temperature');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const popularTools = useMemo(() => TOOLS_CATALOG.filter((t) => t.popular).slice(0, 8), []);
  const featuredTools = useMemo(() => {
    const flagged = TOOLS_CATALOG.filter((t) => t.featured);
    if (flagged.length >= 6) return flagged.slice(0, 6);
    const fallbackSlugs = [
      'live-weather',
      'solar-energy-savings-calculator',
      'rainwater-harvesting-calculator',
      'car-carbon-emissions-calculator',
      'energy-efficiency-calculator',
      'global-temperature-tracker',
    ];
    return fallbackSlugs
      .map((s) => TOOLS_CATALOG.find((t) => t.slug === s))
      .filter((t): t is NonNullable<typeof t> => Boolean(t));
  }, []);
  const recentlyAddedTools = useMemo(
    () => TOOLS_CATALOG.filter((t) => t.recentlyAdded).slice(0, 9),
    []
  );
  const categoryTools = getToolsByCategory(activeCategory);
  const activeCategoryPage = CATEGORY_PAGES.find((c) => c.id === activeCategory);

  const heroMatches = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return [];
    return TOOLS_CATALOG.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q)) ||
        (t.countryTags ?? []).some((c) => c.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [heroQuery]);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroQuery.trim();
    if (!q) {
      navigate('/all-tools');
      return;
    }
    if (heroMatches.length === 1) {
      navigate(heroMatches[0].path);
    } else {
      navigate(`/all-tools?q=${encodeURIComponent(q)}`);
    }
  };

  const uvInfo = weather ? classifyUvIndex(weather.uvIndex) : null;
  const daylightHours = weather ? weather.daylightDurationSec / 3600 : 12;

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* SECTION 1: HERO SECTION + PROMINENT GLOBAL SEARCH BAR */}
      <section className="relative pt-10 sm:pt-14 lg:pt-16 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-[#15803D] dark:text-[#84CC16]">
                RajClimateBox · Part of RajToolBox Network
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.08] text-[#163326] dark:text-[#E8F4ED]">
                Free Climate & Environmental Tools
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9] max-w-xl">
                Understand Climate. Measure Impact. Act Smarter. Fast, transparent calculators for temperature, carbon footprint, home energy, solar savings, water conservation, recycling, and live weather.
              </p>

              {/* Prominent Global Inline Search Bar */}
              <div className="relative max-w-xl">
                <form onSubmit={handleHeroSearchSubmit} role="search" aria-label="Search climate and environmental tools">
                  <div className="relative flex items-center">
                    <Search className="w-5 h-5 text-[#15803D] dark:text-[#84CC16] absolute left-4 pointer-events-none" aria-hidden="true" />
                    <input
                      type="text"
                      value={heroQuery}
                      onFocus={() => setHeroSearchFocused(true)}
                      onBlur={() => setTimeout(() => setHeroSearchFocused(false), 160)}
                      onChange={(e) => setHeroQuery(e.target.value)}
                      placeholder={`Search ${TOOLS_CATALOG.length} tools (e.g. Celsius, carbon, solar, rainwater, LED)...`}
                      className="w-full h-14 pl-12 pr-28 rounded-2xl bg-white dark:bg-[#12261E] border border-[#C6E2D2] dark:border-[#214034] shadow-sm text-sm text-[#163326] dark:text-[#E8F4ED] placeholder:text-[#6B8778] focus:border-[#15803D] dark:focus:border-[#84CC16] focus:outline-none"
                    />
                    {heroQuery && (
                      <button
                        type="button"
                        onClick={() => setHeroQuery('')}
                        aria-label="Clear search"
                        className="absolute right-[5.5rem] p-1.5 text-[#6B8778] hover:text-[#163326] dark:hover:text-white cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="submit"
                      className="absolute right-2 h-10 px-4 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Search
                    </button>
                  </div>
                </form>

                {/* Instant Dropdown Suggestions */}
                {heroSearchFocused && heroQuery.trim().length > 0 && (
                  <div className="absolute z-30 inset-x-0 mt-2 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] shadow-xl overflow-hidden">
                    {heroMatches.length === 0 ? (
                      <p className="px-4 py-3 text-xs text-[#4F6B5D] dark:text-[#9DB8A9]">
                        No instant matches for “{heroQuery}”. Press Search to filter the full directory.
                      </p>
                    ) : (
                      <ul className="divide-y divide-[#E3F0E8] dark:divide-[#1B352A]">
                        {heroMatches.map((tool) => (
                          <li key={tool.slug}>
                            <Link
                              to={tool.path}
                              className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F3FAF6] dark:hover:bg-[#0B1712] transition-colors"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="w-8 h-8 rounded-lg bg-[#EAF5EE] dark:bg-[#0B1712] text-[#15803D] dark:text-[#84CC16] flex items-center justify-center shrink-0">
                                  <ToolIcon name={tool.icon} className="w-4 h-4" />
                                </span>
                                <div className="min-w-0">
                                  <p className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED] truncate">
                                    {tool.name}
                                  </p>
                                  <p className="text-xs text-[#5A7567] dark:text-[#8AA697] truncate">
                                    {tool.categoryLabel}
                                  </p>
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-[#6B8778] shrink-0" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/all-tools"
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-gradient-to-r from-[#15803D] to-[#0284C7] hover:from-[#166534] hover:to-[#0369A1] text-white text-sm font-semibold shadow-sm transition-all whitespace-nowrap shrink-0"
                >
                  <span>Explore All {TOOLS_CATALOG.length} Tools</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href="#countries"
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-xl border border-[#D2E7DC] dark:border-[#214034] bg-white dark:bg-[#12261E] text-[#163326] dark:text-[#E8F4ED] hover:border-[#15803D] dark:hover:border-[#84CC16] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <Globe2 className="w-4 h-4 text-[#15803D] dark:text-[#84CC16]" aria-hidden="true" />
                  <span>Browse 10 Countries</span>
                </a>
              </div>

              {/* Clean unboxed quantitative anchors */}
              <div className="pt-5 border-t border-[#D2E7DC] dark:border-[#214034] grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <p className="text-2xl font-bold font-data text-[#163326] dark:text-[#E8F4ED]">{TOOLS_CATALOG.length}</p>
                  <p className="text-xs text-[#5A7567] dark:text-[#8AA697] mt-0.5">Climate & Eco Tools</p>
                </div>
                <div>
                  <p className="text-2xl font-bold font-data text-[#15803D] dark:text-[#84CC16]">10</p>
                  <p className="text-xs text-[#5A7567] dark:text-[#8AA697] mt-0.5">Country Editions</p>
                </div>
                <div>
                  <p className="text-2xl font-bold font-data text-[#0284C7] dark:text-[#06B6D4]">144 yrs</p>
                  <p className="text-xs text-[#5A7567] dark:text-[#8AA697] mt-0.5">NASA Temp Record</p>
                </div>
              </div>
            </div>

            {/* Right 3-Visual Editorial Climate Composition */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-[#D2E7DC] dark:border-[#214034] bg-[#0B1712]">
                <ResilientImage
                  src={SITE_MEDIA.heroEarth.src}
                  alt={SITE_MEDIA.heroEarth.alt}
                  fallbackLabel={SITE_MEDIA.heroEarth.caption}
                  priority
                  className="w-full aspect-[16/9] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1712]/88 via-[#0B1712]/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#84CC16]">Planetary Observation</p>
                    <p className="text-sm sm:text-base font-semibold text-white">
                      Earth Atmosphere & Global Climate Baseline
                    </p>
                  </div>
                  <div className="px-3.5 py-2 rounded-xl bg-[#0B1712]/80 backdrop-blur-sm border border-white/15 text-right">
                    <p className="text-[11px] text-[#B9DAC9]">NASA 2024 Anomaly</p>
                    <p className="text-sm font-bold font-data text-[#84CC16]">+1.28 °C vs 1951–80</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative rounded-2xl overflow-hidden border border-[#D2E7DC] dark:border-[#214034] bg-[#0B1712]">
                  <ResilientImage
                    src={SITE_MEDIA.heroNature.src}
                    alt={SITE_MEDIA.heroNature.alt}
                    fallbackLabel={SITE_MEDIA.heroNature.caption}
                    priority
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1712]/88 via-[#0B1712]/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5">
                    <p className="text-[11px] font-medium text-[#84CC16]">Live Meteorology</p>
                    <p className="text-sm font-semibold text-white">
                      {weather
                        ? `${weather.location.name}: ${formatTemp(weather.temperatureC, unit)} · ${weather.conditionLabel}`
                        : 'Live Global Conditions'}
                    </p>
                  </div>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-[#D2E7DC] dark:border-[#214034] bg-[#0B1712]">
                  <ResilientImage
                    src={SITE_MEDIA.heroDataViz.src}
                    alt={SITE_MEDIA.heroDataViz.alt}
                    fallbackLabel={SITE_MEDIA.heroDataViz.caption}
                    priority
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1712]/88 via-[#0B1712]/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5">
                    <p className="text-[11px] font-medium text-[#06B6D4]">Scientific Telemetry</p>
                    <p className="text-sm font-semibold text-white">
                      Mauna Loa CO₂ <span className="font-data text-[#84CC16]">424.6 ppm</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: POPULAR CLIMATE TOOLS */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16]">Most Used Instruments</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#163326] dark:text-[#E8F4ED]">
                Popular Climate Tools
              </h2>
            </div>
            <Link
              to="/all-tools?popular=1"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#84CC16] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Browse All Popular Tools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {popularTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: 10 VISIBLE COUNTRY CARDS WITH FLAGS */}
      <section id="countries" className="scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16]">
                International Editions · Manual Selection Only
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#163326] dark:text-[#E8F4ED]">
                Explore Tools by Country
              </h2>
              <p className="text-sm text-[#4F6B5D] dark:text-[#9DB8A9] max-w-2xl">
                Choose your country to open tailored tool recommendations aligned with local unit conventions (°C/°F, km/miles, currency) without automatic redirects or fabricated regional data.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {COUNTRIES_CATALOG.map((country) => (
              <Link
                key={country.slug}
                to={country.path}
                className="group p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] hover:border-[#15803D] dark:hover:border-[#84CC16] hover:shadow-md transition-all flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-3xl leading-none" role="img" aria-label={`${country.name} flag`}>
                    {country.flag}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-[#6B8778] group-hover:text-[#15803D] dark:group-hover:text-[#84CC16] group-hover:translate-x-0.5 transition-all"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#163326] dark:text-[#E8F4ED] group-hover:text-[#15803D] dark:group-hover:text-[#84CC16] transition-colors">
                    {country.shortName}
                  </h3>
                  <p className="text-xs text-[#5A7567] dark:text-[#8AA697] mt-0.5">
                    {country.temperatureUnit.split(' ')[0]} · {country.distanceUnit} · {country.currencyCode}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdsterraBanner variant="320x50" slotName="homepage-mobile-mid" mobileOnly />
      </div>

      {/* SECTION 4: 5 CLIMATE TOOL CATEGORIES */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16]">
                Complete {TOOLS_CATALOG.length}-Tool Suite
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#163326] dark:text-[#E8F4ED]">
                5 Climate Tool Categories
              </h2>
            </div>
            {activeCategoryPage && (
              <Link
                to={activeCategoryPage.path}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#84CC16] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Open {activeCategoryPage.name} Hub</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {TOOL_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    active
                      ? 'bg-[#15803D] border-[#15803D] text-white shadow-sm'
                      : 'bg-white dark:bg-[#12261E] border-[#D2E7DC] dark:border-[#214034] text-[#163326] dark:text-[#E8F4ED] hover:border-[#15803D] dark:hover:border-[#84CC16]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold">{cat.shortName}</span>
                    <span
                      className={`text-xs font-data font-semibold ${
                        active ? 'text-[#D9F99D]' : 'text-[#15803D] dark:text-[#84CC16]'
                      }`}
                    >
                      {cat.count}
                    </span>
                  </div>
                  <p
                    className={`text-[11px] leading-relaxed line-clamp-2 ${
                      active ? 'text-[#E6F4EC]' : 'text-[#4F6B5D] dark:text-[#9DB8A9]'
                    }`}
                  >
                    {cat.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {categoryTools.slice(0, 6).map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>

          {categoryTools.length > 6 && activeCategoryPage && (
            <div className="text-center pt-1">
              <Link
                to={activeCategoryPage.path}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-[#D2E7DC] dark:border-[#214034] bg-white dark:bg-[#12261E] text-sm font-semibold text-[#15803D] dark:text-[#84CC16] hover:border-[#15803D] transition-colors"
              >
                <span>View all {categoryTools.length} {activeCategoryPage.name}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5: FEATURED TOOLS */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#0284C7] dark:text-[#06B6D4]">Flagship Calculators</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#163326] dark:text-[#E8F4ED]">
                Featured Tools
              </h2>
            </div>
            <Link
              to="/all-tools"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#84CC16] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View All {TOOLS_CATALOG.length} Tools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: RECENTLY ADDED TOOLS */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16]">Freshly Released Calculators</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#163326] dark:text-[#E8F4ED]">
                Recently Added Tools
              </h2>
            </div>
            <Link
              to="/all-tools?recent=1"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#84CC16] hover:underline whitespace-nowrap shrink-0"
            >
              <span>See All New Tools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentlyAddedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* Native Editorial Ad Placement */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdsterraNativeBanner slotName="homepage-tools-native" />
      </div>

      {/* SECTION 7: LIVE WEATHER SEARCH DASHBOARD (Preserved Working Feature) */}
      <section id="live-weather-dashboard" className="scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#0284C7] dark:text-[#06B6D4]">
                Live Atmospheric Station · Open-Meteo API
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#163326] dark:text-[#E8F4ED]">
                Live Weather Dashboard
              </h2>
              <p className="text-sm text-[#4F6B5D] dark:text-[#9DB8A9] max-w-2xl">
                Search any city worldwide or use optional browser geolocation for real-time temperature, wind, pressure, UV index, visibility, and solar timings.
              </p>
            </div>
            <Link
              to="/tools/7-day-weather-forecast"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#84CC16] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Open 7-Day Forecast</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <LiveWeatherDashboard externalWeatherState={weatherState} />

          {/* Compact Today's Weather Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED]">UV Exposure</span>
                <Sun className="w-4 h-4 text-[#92400E] dark:text-[#F5C76B]" aria-hidden="true" />
              </div>
              <p className="text-2xl font-bold font-data text-[#15803D] dark:text-[#84CC16]">
                {weather ? weather.uvIndex.toFixed(1) : '--'}
              </p>
              <p className="text-xs text-[#4F6B5D] dark:text-[#9DB8A9]">
                {uvInfo ? `${uvInfo.category} · Peak ${weather?.uvMaxToday}` : 'Awaiting live reading'}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED]">Wind & Gusts</span>
                <Wind className="w-4 h-4 text-[#0284C7] dark:text-[#06B6D4]" aria-hidden="true" />
              </div>
              <p className="text-2xl font-bold font-data text-[#15803D] dark:text-[#84CC16]">
                {weather ? formatWind(weather.windSpeedKmh, unit) : '--'}
              </p>
              <p className="text-xs text-[#4F6B5D] dark:text-[#9DB8A9]">
                {weather ? `${weather.windDirectionCardinal} · Gusts ${formatWind(weather.windGustsKmh, unit)}` : 'Awaiting live reading'}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED]">Barometric & Dew Point</span>
                <Gauge className="w-4 h-4 text-[#15803D] dark:text-[#84CC16]" aria-hidden="true" />
              </div>
              <p className="text-2xl font-bold font-data text-[#15803D] dark:text-[#84CC16]">
                {weather ? `${weather.pressureHpa} hPa` : '--'}
              </p>
              <p className="text-xs text-[#4F6B5D] dark:text-[#9DB8A9]">
                {weather ? `RH ${weather.humidity}% · Dew point ${formatTemp(weather.dewPointC, unit)}` : 'Awaiting live reading'}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED]">Solar & Daylight</span>
                <Sunrise className="w-4 h-4 text-[#92400E] dark:text-[#F5C76B]" aria-hidden="true" />
              </div>
              <p className="text-2xl font-bold font-data text-[#15803D] dark:text-[#84CC16]">
                {weather ? `${daylightHours.toFixed(1)} hrs` : '--'}
              </p>
              <p className="text-xs font-data text-[#4F6B5D] dark:text-[#9DB8A9]">
                {weather ? `Rise ${weather.sunrise.slice(11, 16)} · Set ${weather.sunset.slice(11, 16)}` : 'Awaiting ephemeris'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: GLOBAL CLIMATE MAP & OBSERVATORY CHARTS (Preserved) */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16]">Verified Planetary Datasets</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#163326] dark:text-[#E8F4ED]">
                Global Climate Map & Indicators
              </h2>
            </div>
            <Link
              to="/climate-insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#84CC16] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Open Full Climate Observatory</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <GlobalClimateMap />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#163326] dark:text-[#E8F4ED]">
                    Global Temperature Anomaly (1880–2024)
                  </h3>
                  <p className="text-xs text-[#5A7567] dark:text-[#8AA697]">
                    {CLIMATE_DATA_CITATIONS.temperature.source}
                  </p>
                </div>
                <Link to="/tools/global-temperature-tracker" className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16] hover:underline whitespace-nowrap">
                  Inspect Tool
                </Link>
              </div>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={NASA_GISTEMP_SERIES} margin={{ top: 8, right: 10, left: -16, bottom: 0 }}>
                    <defs>
                      <linearGradient id="homeTempGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#84CC16" stopOpacity={0.45} />
                        <stop offset="95%" stopColor="#84CC16" stopOpacity={0.04} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#6B8778" strokeOpacity={0.2} />
                    <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#6B8778" />
                    <YAxis tick={{ fontSize: 11 }} stroke="#6B8778" unit="°C" />
                    <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#E8F4ED', fontSize: 12 }} />
                    <Area type="monotone" dataKey="anomalyC" name="Anomaly (°C)" stroke="#15803D" strokeWidth={2.2} fill="url(#homeTempGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#163326] dark:text-[#E8F4ED]">
                    Mauna Loa Atmospheric CO₂ (1960–2024)
                  </h3>
                  <p className="text-xs text-[#5A7567] dark:text-[#8AA697]">
                    {CLIMATE_DATA_CITATIONS.co2.source}
                  </p>
                </div>
                <Link to="/tools/climate-change-explorer" className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16] hover:underline whitespace-nowrap">
                  Inspect Tool
                </Link>
              </div>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={NOAA_CO2_SERIES} margin={{ top: 8, right: 10, left: -10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="homeCo2Grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0284C7" stopOpacity={0.42} />
                        <stop offset="95%" stopColor="#0284C7" stopOpacity={0.04} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#6B8778" strokeOpacity={0.2} />
                    <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#6B8778" />
                    <YAxis domain={[310, 435]} tick={{ fontSize: 11 }} stroke="#6B8778" unit=" ppm" />
                    <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#E8F4ED', fontSize: 12 }} />
                    <Area type="monotone" dataKey="ppm" name="CO₂ (ppm)" stroke="#0284C7" strokeWidth={2.2} fill="url(#homeCo2Grad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: WHY CHOOSE RAJCLIMATEBOX */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-10 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16]">Scientific Integrity First</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#163326] dark:text-[#E8F4ED]">
                Why Choose RajClimateBox?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: ShieldCheck,
                  title: 'No Fabricated Data',
                  desc: 'Live dashboards fetch real Open-Meteo readings, and no tool invents hidden country emission factors or fake reviews.',
                },
                {
                  icon: SlidersHorizontal,
                  title: 'Editable Emission Factors',
                  desc: 'Customize grid intensity, fuel factors, electricity tariffs, and runoff ratios to match real local conditions.',
                },
                {
                  icon: Globe2,
                  title: '10 Country Editions',
                  desc: 'Dedicated metric, imperial, and mixed-unit tool guides for India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore, and Japan.',
                },
                {
                  icon: Leaf,
                  title: 'Tools-Only Simplicity',
                  desc: 'Fast, distraction-free calculators with clear governing formulas, worked examples, and instant browser-side computation.',
                },
              ].map((item) => (
                <div key={item.title} className="space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EAF5EE] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] flex items-center justify-center text-[#15803D] dark:text-[#84CC16]">
                    <item.icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[#163326] dark:text-[#E8F4ED]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: FAQ SECTION */}
      <section>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16]">Questions & Answers</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#163326] dark:text-[#E8F4ED]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#D2E7DC] dark:divide-[#214034] rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] overflow-hidden">
            {HOMEPAGE_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F3FAF6] dark:hover:bg-[#173227] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#163326] dark:text-[#E8F4ED]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#15803D] dark:text-[#84CC16] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
