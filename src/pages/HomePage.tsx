import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  CloudSun,
  Compass,
  Droplets,
  Gauge,
  Globe2,
  Leaf,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  Sunrise,
  Wind,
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
import { ToolCard } from '../components/ToolCard';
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
import { classifyUvIndex } from '../utils/calculations';

const HOMEPAGE_ARTICLES = [
  {
    id: 'ocean-circulation',
    category: 'Ocean & Atmosphere',
    readTime: '5 min read',
    date: 'Climate Science Briefing',
    title: 'How Ocean Heat Transport Shapes Regional Weather Patterns',
    excerpt:
      'Surface currents carry enormous thermal energy from equatorial waters toward higher latitudes, moderating coastal winters and fueling monsoon systems.',
    image: SITE_MEDIA.articleOcean,
    linkTo: '/guides/ocean-heat-transport-and-weather',
  },
  {
    id: 'solar-grid-shift',
    category: 'Energy & Insolation',
    readTime: '4 min read',
    date: 'Environmental Analysis',
    title: 'Understanding Peak Solar Irradiance and Grid Carbon Intensity',
    excerpt:
      'Why identical rooftop solar panels produce very different annual kilowatt-hours across latitudes, cloud regimes, and regional electricity grids.',
    image: SITE_MEDIA.articleRenewable,
    linkTo: '/guides/solar-irradiance-and-grid-carbon-intensity',
  },
  {
    id: 'cryosphere-sea-level',
    category: 'Cryosphere & Sea Level',
    readTime: '6 min read',
    date: 'Observational Record',
    title: 'Thermal Expansion vs. Land Ice Melt in Modern Sea Level Rise',
    excerpt:
      'Satellite altimetry since 1993 shows global sea level rising faster each decade as ocean warming and glacier mass loss compound.',
    image: SITE_MEDIA.articleGlacier,
    linkTo: '/guides/thermal-expansion-vs-land-ice-sea-level',
  },
];

const HOMEPAGE_FAQS = [
  {
    q: 'Where does RajClimateBox get its live weather data?',
    a: 'Live weather observations, 7-day forecasts, UV curves, and global map station readings are fetched directly from the Open-Meteo meteorological API, which integrates NOAA, ECMWF, DWD, and WMO weather model outputs. Every reading displays its observation timestamp and source attribution.',
  },
  {
    q: 'Are climate charts like global temperature and CO₂ live feeds?',
    a: 'No—and RajClimateBox labels them transparently. Global temperature anomalies (NASA GISS GISTEMP v4), atmospheric CO₂ (NOAA Mauna Loa), and sea level records (CSIRO/NASA) are published historical scientific datasets that update periodically as research agencies validate new records.',
  },
  {
    q: 'How accurate are the environmental footprint calculators?',
    a: 'Our Carbon Footprint, Water Footprint, Household Energy, Solar Radiation, and Tree Carbon Offset tools use established reference factors from IEA, EPA, DEFRA, and the Water Footprint Network. They provide transparent, reproducible estimates for education and planning rather than metered scientific audits.',
  },
  {
    q: 'Do I need to create an account or supply an API key?',
    a: 'No account or API key is required. All 25 weather, climate, environmental, and scientific utility tools are free to use directly in your browser on desktop or mobile.',
  },
  {
    q: 'How does RajClimateBox relate to RajToolBox Network?',
    a: 'RajClimateBox is part of the RajToolBox Network founded by Raj Singh—a family of focused, fast, and clean online utility platforms built with consistent usability and clear explanations.',
  },
];

export function HomePage() {
  useSeo({
    title: 'RajClimateBox – Explore Weather. Understand Climate.',
    description:
      'Explore live weather forecasts, interactive global climate maps, NASA & NOAA climate records, and 25 scientific environmental calculators on RajClimateBox.',
    canonicalPath: '/',
  });

  const weatherState = useWeather(DEFAULT_LOCATIONS[0]);
  const { weather, unit } = weatherState;

  const [activeCategory, setActiveCategory] = useState<ToolCategoryId>('weather');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const popularTools = TOOLS_CATALOG.filter((t) => t.popular);
  const categoryTools = getToolsByCategory(activeCategory);
  const environmentalTools = getToolsByCategory('environment');

  const uvInfo = weather ? classifyUvIndex(weather.uvIndex) : null;
  const daylightHours = weather ? weather.daylightDurationSec / 3600 : 12;

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* SECTION 2: PREMIUM HERO SECTION (with 3 unique climate visuals) */}
      <section className="relative pt-10 sm:pt-14 lg:pt-16 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-[#087F8C] dark:text-[#65C7A5]">
                RajClimateBox · Part of RajToolBox Network
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.08] text-[#172C35] dark:text-[#EAF5F6]">
                Understand Our Planet. One Forecast at a Time.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#556B73] dark:text-[#9BB5BF] max-w-xl">
                Explore live weather, discover climate insights, calculate environmental impact and understand the changing world with powerful online tools.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/all-tools"
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-gradient-to-r from-[#087F8C] to-[#12A6A6] hover:from-[#066873] hover:to-[#0E8D8D] text-white text-sm font-semibold shadow-sm transition-all whitespace-nowrap shrink-0"
                >
                  <span>Explore Climate Tools</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href="#live-weather-dashboard"
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-xl border border-[#DFEBEB] dark:border-[#1E3F4F] bg-white dark:bg-[#102B37] text-[#172C35] dark:text-[#EAF5F6] hover:border-[#087F8C] dark:hover:border-[#65C7A5] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <CloudSun className="w-4 h-4 text-[#087F8C] dark:text-[#65C7A5]" aria-hidden="true" />
                  <span>Check Live Weather</span>
                </a>
              </div>

              {/* Clean unboxed quantitative anchors */}
              <div className="pt-6 border-t border-[#DFEBEB] dark:border-[#1E3F4F] grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <p className="text-2xl font-bold font-data text-[#172C35] dark:text-[#EAF5F6]">25</p>
                  <p className="text-xs text-[#556B73] dark:text-[#8DA9B3] mt-0.5">Scientific Tools</p>
                </div>
                <div>
                  <p className="text-2xl font-bold font-data text-[#087F8C] dark:text-[#65C7A5]">144 yrs</p>
                  <p className="text-xs text-[#556B73] dark:text-[#8DA9B3] mt-0.5">NASA Temp Record</p>
                </div>
                <div>
                  <p className="text-2xl font-bold font-data text-[#172C35] dark:text-[#EAF5F6]">Global</p>
                  <p className="text-xs text-[#556B73] dark:text-[#8DA9B3] mt-0.5">Open-Meteo Live API</p>
                </div>
              </div>
            </div>

            {/* Right 3-Visual Editorial Climate Composition */}
            <div className="lg:col-span-6 space-y-4">
              {/* Visual 1: Earth & Climate from Space */}
              <div className="relative rounded-2xl overflow-hidden border border-[#DFEBEB] dark:border-[#1E3F4F] bg-[#091D27]">
                <ResilientImage
                  src={SITE_MEDIA.heroEarth.src}
                  alt={SITE_MEDIA.heroEarth.alt}
                  fallbackLabel={SITE_MEDIA.heroEarth.caption}
                  priority
                  className="w-full aspect-[16/9] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091D27]/85 via-[#091D27]/15 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#65C7A5]">Planetary Observation</p>
                    <p className="text-sm sm:text-base font-semibold text-white">
                      Earth Atmosphere & Global Climate Baseline
                    </p>
                  </div>
                  <div className="px-3.5 py-2 rounded-xl bg-[#091D27]/80 backdrop-blur-sm border border-white/15 text-right">
                    <p className="text-[11px] text-[#B8D4DA]">NASA 2024 Anomaly</p>
                    <p className="text-sm font-bold font-data text-[#F5C76B]">+1.28 °C vs 1951–80</p>
                  </div>
                </div>
              </div>

              {/* Visual 2 (Weather & Nature) + Visual 3 (Climate Data Visualization) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative rounded-2xl overflow-hidden border border-[#DFEBEB] dark:border-[#1E3F4F] bg-[#091D27]">
                  <ResilientImage
                    src={SITE_MEDIA.heroNature.src}
                    alt={SITE_MEDIA.heroNature.alt}
                    fallbackLabel={SITE_MEDIA.heroNature.caption}
                    priority
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091D27]/85 via-[#091D27]/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5">
                    <p className="text-[11px] font-medium text-[#65C7A5]">Live Meteorology</p>
                    <p className="text-sm font-semibold text-white">
                      {weather
                        ? `${weather.location.name}: ${formatTemp(weather.temperatureC, unit)} · ${weather.conditionLabel}`
                        : 'Alpine Fronts & Local Conditions'}
                    </p>
                  </div>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-[#DFEBEB] dark:border-[#1E3F4F] bg-[#091D27]">
                  <ResilientImage
                    src={SITE_MEDIA.heroDataViz.src}
                    alt={SITE_MEDIA.heroDataViz.alt}
                    fallbackLabel={SITE_MEDIA.heroDataViz.caption}
                    priority
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091D27]/85 via-[#091D27]/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5">
                    <p className="text-[11px] font-medium text-[#F5C76B]">Scientific Telemetry</p>
                    <p className="text-sm font-semibold text-white">
                      Ocean Currents & CO₂ <span className="font-data text-[#65C7A5]">424.6 ppm</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: LIVE WEATHER SEARCH DASHBOARD */}
      <section id="live-weather-dashboard" className="scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">
                Live Atmospheric Station
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#172C35] dark:text-[#EAF5F6]">
                Live Weather Search Dashboard
              </h2>
              <p className="text-sm text-[#556B73] dark:text-[#9BB5BF] max-w-2xl">
                Search any city worldwide or use browser geolocation for real-time Open-Meteo temperature, wind, barometric pressure, UV, visibility, and solar timings.
              </p>
            </div>
            <Link
              to="/tools/7-day-weather-forecast"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Open 7-Day Forecast</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <LiveWeatherDashboard externalWeatherState={weatherState} />
        </div>
      </section>

      {/* SECTION 4: TODAY'S WEATHER HIGHLIGHTS */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">
              Atmospheric Briefing {weather ? `· ${weather.location.name}` : ''}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172C35] dark:text-[#EAF5F6]">
              Today’s Weather Highlights
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Highlight 1: UV Safety */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#172C35] dark:text-[#EAF5F6]">UV Exposure</span>
                <Sun className="w-5 h-5 text-[#D99B26] dark:text-[#F5C76B]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-3xl font-bold font-data text-[#087F8C] dark:text-[#65C7A5]">
                  {weather ? weather.uvIndex.toFixed(1) : '--'}
                </p>
                <p className="text-xs font-semibold text-[#172C35] dark:text-[#EAF5F6] mt-1">
                  {uvInfo ? `${uvInfo.category} · Daily peak ${weather?.uvMaxToday}` : 'Awaiting live reading'}
                </p>
                <p className="text-xs text-[#556B73] dark:text-[#9BB5BF] mt-1.5 leading-relaxed">
                  {uvInfo?.spf ?? 'Select a city above to inspect UV guidance.'}
                </p>
              </div>
              <Link to="/tools/uv-index-checker" className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline">
                Open UV Index Checker
              </Link>
            </div>

            {/* Highlight 2: Wind & Gusts */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#172C35] dark:text-[#EAF5F6]">Wind & Vector</span>
                <Wind className="w-5 h-5 text-[#087F8C] dark:text-[#65C7A5]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-3xl font-bold font-data text-[#087F8C] dark:text-[#65C7A5]">
                  {weather ? formatWind(weather.windSpeedKmh, unit) : '--'}
                </p>
                <p className="text-xs font-semibold text-[#172C35] dark:text-[#EAF5F6] mt-1">
                  {weather
                    ? `Bearing ${weather.windDirectionCardinal} (${weather.windDirectionDeg}°) · Gusts ${formatWind(weather.windGustsKmh, unit)}`
                    : 'Awaiting live reading'}
                </p>
                <p className="text-xs text-[#556B73] dark:text-[#9BB5BF] mt-1.5 leading-relaxed">
                  Measured at standard 10-meter meteorological anemometer reference height.
                </p>
              </div>
              <Link to="/tools/wind-speed-converter" className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline">
                Convert Wind Speed & Beaufort
              </Link>
            </div>

            {/* Highlight 3: Pressure & Moisture */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#172C35] dark:text-[#EAF5F6]">Barometric & Dew Point</span>
                <Gauge className="w-5 h-5 text-[#087F8C] dark:text-[#65C7A5]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-3xl font-bold font-data text-[#087F8C] dark:text-[#65C7A5]">
                  {weather ? `${weather.pressureHpa} hPa` : '--'}
                </p>
                <p className="text-xs font-semibold text-[#172C35] dark:text-[#EAF5F6] mt-1">
                  {weather
                    ? `Humidity ${weather.humidity}% · Dew point ${formatTemp(weather.dewPointC, unit)}`
                    : 'Awaiting live reading'}
                </p>
                <p className="text-xs text-[#556B73] dark:text-[#9BB5BF] mt-1.5 leading-relaxed">
                  Standard sea-level reference is 1013.25 hPa. Lower readings often accompany approaching fronts.
                </p>
              </div>
              <Link to="/tools/dew-point-calculator" className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline">
                Analyze Dew Point Comfort
              </Link>
            </div>

            {/* Highlight 4: Daylight Window */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#172C35] dark:text-[#EAF5F6]">Solar & Daylight</span>
                <Sunrise className="w-5 h-5 text-[#D99B26] dark:text-[#F5C76B]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-3xl font-bold font-data text-[#087F8C] dark:text-[#65C7A5]">
                  {weather ? `${daylightHours.toFixed(1)} hrs` : '--'}
                </p>
                <p className="text-xs font-semibold text-[#172C35] dark:text-[#EAF5F6] mt-1 font-data">
                  {weather
                    ? `Rise ${weather.sunrise.slice(11, 16)} · Set ${weather.sunset.slice(11, 16)}`
                    : 'Awaiting solar ephemeris'}
                </p>
                <p className="text-xs text-[#556B73] dark:text-[#9BB5BF] mt-1.5 leading-relaxed">
                  Local photoperiod computed from horizon refraction and Earth’s seasonal declination.
                </p>
              </div>
              <Link to="/tools/daylight-hours-calculator" className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline">
                Explore Annual Daylight Curve
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: POPULAR CLIMATE TOOLS */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">Most Used Instruments</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#172C35] dark:text-[#EAF5F6]">
                Popular Climate & Weather Tools
              </h2>
            </div>
            <Link
              to="/all-tools"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Browse All 25 Tools</span>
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdsterraBanner variant="320x50" slotName="homepage-mobile-mid" mobileOnly />
      </div>

      {/* SECTION 6: EXPLORE TOOLS BY CATEGORY */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">Complete 25-Tool Suite</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172C35] dark:text-[#EAF5F6]">
              Explore Tools by Category
            </h2>
          </div>

          {/* Interactive Category Selector Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TOOL_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`text-left p-5 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#087F8C] border-[#087F8C] text-white'
                      : 'bg-white dark:bg-[#102B37] border-[#DFEBEB] dark:border-[#1E3F4F] text-[#172C35] dark:text-[#EAF5F6] hover:border-[#087F8C] dark:hover:border-[#65C7A5]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-base font-bold">{cat.name}</span>
                    <span
                      className={`text-xs font-data font-semibold ${
                        active ? 'text-[#F5C76B]' : 'text-[#087F8C] dark:text-[#65C7A5]'
                      }`}
                    >
                      {cat.count} tools
                    </span>
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      active ? 'text-[#E3F5F5]' : 'text-[#556B73] dark:text-[#9BB5BF]'
                    }`}
                  >
                    {cat.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {categoryTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: GLOBAL WEATHER AND CLIMATE MAP */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">Planetary Spatial View</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#172C35] dark:text-[#EAF5F6]">
                Global Weather and Climate Map
              </h2>
              <p className="text-sm text-[#556B73] dark:text-[#9BB5BF] max-w-2xl">
                Switch between live surface temperature distribution, wind vectors, precipitation, and Köppen warming zones across 18 global reference stations.
              </p>
            </div>
            <Link
              to="/tools/climate-comparison"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Compare Two Cities</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <GlobalClimateMap />
        </div>
      </section>

      {/* SECTION 8: CLIMATE INSIGHTS AND STATISTICS */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">
                Verified Historical Records (NASA GISS & NOAA)
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#172C35] dark:text-[#EAF5F6]">
                Climate Insights and Statistics
              </h2>
            </div>
            <Link
              to="/climate-insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Open Full Climate Observatory</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 4 Headline Planetary Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: '2024 Global Temp Anomaly', value: '+1.28 °C', note: 'vs. 1951–1980 baseline · NASA GISTEMP' },
              { label: '2024 Atmospheric CO₂', value: '424.6 ppm', note: 'Annual mean · NOAA Mauna Loa' },
              { label: 'Sea Level Rise Since 1900', value: '+254 mm', note: 'Current pace ~4.6 mm/yr · NASA/CSIRO' },
              { label: 'Global Methane (CH₄)', value: '1,931 ppb', note: '2024 annual mean · NOAA GML' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-5 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F]"
              >
                <p className="text-xs font-medium text-[#556B73] dark:text-[#8DA9B3]">{stat.label}</p>
                <p className="text-3xl font-bold font-data text-[#087F8C] dark:text-[#65C7A5] mt-1.5">{stat.value}</p>
                <p className="text-xs text-[#556B73] dark:text-[#9BB5BF] mt-1">{stat.note}</p>
              </div>
            ))}
          </div>

          {/* Dual Interactive Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#172C35] dark:text-[#EAF5F6]">
                    Global Temperature Anomaly (1880–2024)
                  </h3>
                  <p className="text-xs text-[#556B73] dark:text-[#8DA9B3]">
                    {CLIMATE_DATA_CITATIONS.temperature.source}
                  </p>
                </div>
                <Link to="/tools/global-temperature-tracker" className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline whitespace-nowrap">
                  Inspect Tool
                </Link>
              </div>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={NASA_GISTEMP_SERIES} margin={{ top: 8, right: 10, left: -16, bottom: 0 }}>
                    <defs>
                      <linearGradient id="homeTempGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F5C76B" stopOpacity={0.45} />
                        <stop offset="95%" stopColor="#F5C76B" stopOpacity={0.04} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
                    <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#71838A" />
                    <YAxis tick={{ fontSize: 11 }} stroke="#71838A" unit="°C" />
                    <Tooltip contentStyle={{ backgroundColor: '#091D27', borderColor: '#1E3F4F', borderRadius: 10, color: '#EAF5F6', fontSize: 12 }} />
                    <Area type="monotone" dataKey="anomalyC" name="Anomaly (°C)" stroke="#D99B26" strokeWidth={2.2} fill="url(#homeTempGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#172C35] dark:text-[#EAF5F6]">
                    Mauna Loa Atmospheric CO₂ (1960–2024)
                  </h3>
                  <p className="text-xs text-[#556B73] dark:text-[#8DA9B3]">
                    {CLIMATE_DATA_CITATIONS.co2.source}
                  </p>
                </div>
                <Link to="/tools/climate-change-explorer" className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline whitespace-nowrap">
                  Inspect Tool
                </Link>
              </div>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={NOAA_CO2_SERIES} margin={{ top: 8, right: 10, left: -10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="homeCo2Grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#12A6A6" stopOpacity={0.42} />
                        <stop offset="95%" stopColor="#12A6A6" stopOpacity={0.04} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
                    <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#71838A" />
                    <YAxis domain={[310, 435]} tick={{ fontSize: 11 }} stroke="#71838A" unit=" ppm" />
                    <Tooltip contentStyle={{ backgroundColor: '#091D27', borderColor: '#1E3F4F', borderRadius: 10, color: '#EAF5F6', fontSize: 12 }} />
                    <Area type="monotone" dataKey="ppm" name="CO₂ (ppm)" stroke="#087F8C" strokeWidth={2.2} fill="url(#homeCo2Grad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: ENVIRONMENTAL CALCULATORS */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">Sustainability & Impact Modeling</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#172C35] dark:text-[#EAF5F6]">
                Environmental Calculators
              </h2>
              <p className="text-sm text-[#556B73] dark:text-[#9BB5BF] max-w-2xl">
                Transparent estimators built on IEA, EPA, Water Footprint Network, and solar engineering equations—with explicit assumptions and clear limits.
              </p>
            </div>
            <Link
              to="/category/environmental-calculators"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline whitespace-nowrap shrink-0"
            >
              <span>All Environmental Tools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {environmentalTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: WHY CHOOSE RAJCLIMATEBOX? */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-10 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">Scientific Integrity First</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#172C35] dark:text-[#EAF5F6]">
                Why Choose RajClimateBox?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: ShieldCheck,
                  title: 'No Fabricated Weather',
                  desc: 'Live dashboards fetch real Open-Meteo meteorological data with explicit timestamps—never hidden dummy placeholders.',
                },
                {
                  icon: SlidersHorizontal,
                  title: 'Documented Formulas',
                  desc: 'Every calculator displays its governing equation, worked numerical example, and clear physical boundaries.',
                },
                {
                  icon: Globe2,
                  title: 'Published Climate Records',
                  desc: 'Historical temperature, CO₂, and sea level curves cite NASA GISS, NOAA, CSIRO, IPCC AR6, and WMO baselines.',
                },
                {
                  icon: Leaf,
                  title: 'Estimate Transparency',
                  desc: 'Environmental calculators clearly label modeling assumptions and distinguish estimates from metered scientific instruments.',
                },
              ].map((item) => (
                <div key={item.title} className="space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F4FAFA] dark:bg-[#091D27] border border-[#DFEBEB] dark:border-[#1E3F4F] flex items-center justify-center text-[#087F8C] dark:text-[#65C7A5]">
                    <item.icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[#172C35] dark:text-[#EAF5F6]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#556B73] dark:text-[#9BB5BF]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: HOW IT WORKS */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">Simple Workflow</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172C35] dark:text-[#EAF5F6]">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: 'Search a City or Choose a Tool',
                desc: 'Use the global live weather bar, interactive world station map, or search across all 25 specialized weather and climate tools.',
              },
              {
                num: '02',
                title: 'Compute with Real Data & Equations',
                desc: 'Live meteorological tools query Open-Meteo in real time while calculators evaluate SI meteorological and astronomical equations locally.',
              },
              {
                num: '03',
                title: 'Visualize, Interpret & Copy Results',
                desc: 'Explore interactive Recharts curves, check scientific caveats and source citations, and copy formatted summaries in one click.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-3"
              >
                <span className="text-sm font-bold font-data text-[#087F8C] dark:text-[#65C7A5]">
                  {step.num}.
                </span>
                <h3 className="text-lg font-bold text-[#172C35] dark:text-[#EAF5F6]">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[#556B73] dark:text-[#9BB5BF]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: LATEST CLIMATE ARTICLES (3 unique generated editorial images) */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">Editorial Briefings</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#172C35] dark:text-[#EAF5F6]">
                Latest Climate Articles
              </h2>
            </div>
            <Link
              to="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Browse All Climate Guides</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOMEPAGE_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="group rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] overflow-hidden flex flex-col"
              >
                <div className="overflow-hidden aspect-[4/3] bg-[#091D27]">
                  <ResilientImage
                    src={article.image.src}
                    alt={article.image.alt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-[#556B73] dark:text-[#8DA9B3]">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#172C35] dark:text-[#EAF5F6] leading-snug">
                      <Link to={article.linkTo} className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">
                        {article.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#556B73] dark:text-[#9BB5BF] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <Link
                    to={article.linkTo}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline"
                  >
                    <span>Explore Data & Tools</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Native Ad Placement between Latest Climate Articles and FAQ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdsterraNativeBanner slotName="homepage-articles-native" />
      </div>

      {/* SECTION 13: FAQ SECTION */}
      <section>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">Questions & Answers</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172C35] dark:text-[#EAF5F6]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#DFEBEB] dark:divide-[#1E3F4F] rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] overflow-hidden">
            {HOMEPAGE_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F4FAFA] dark:hover:bg-[#143442] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#172C35] dark:text-[#EAF5F6]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#087F8C] dark:text-[#65C7A5] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-[#556B73] dark:text-[#9BB5BF]">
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
