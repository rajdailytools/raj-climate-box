import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { SITE_MEDIA } from '../assets/media';
import { ResilientImage } from '../components/ResilientImage';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { AdsterraNativeBanner } from '../components/ads/AdsterraNativeBanner';
import {
  CLIMATE_DATA_CITATIONS,
  IPCC_SEA_LEVEL_PROJECTIONS,
  NASA_GISTEMP_SERIES,
  NOAA_CO2_SERIES,
  SEA_LEVEL_SERIES,
} from '../services/climateData';

export function ClimateInsightsPage() {
  const jsonLd = useMemo(
    () =>
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Climate Insights', path: '/climate-insights' },
      ]),
    []
  );

  useSeo({
    title: 'Climate Insights & Global Data Observatory | RajClimateBox',
    description:
      'Explore verified historical global warming trends (NASA GISTEMP), Mauna Loa atmospheric CO₂ (NOAA), global sea level rise, and IPCC AR6 climate projections.',
    canonicalPath: '/climate-insights',
    jsonLd,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Climate Insights' }]} />

      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">
          Planetary Indicators · Historical Observed Datasets
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172C35] dark:text-[#EAF5F6]">
          Climate Insights & Global Science Observatory
        </h1>
        <p className="text-base text-[#556B73] dark:text-[#9BB5BF] leading-relaxed">
          All planetary trend charts below present published historical datasets from NASA GISS, NOAA Global Monitoring Laboratory, CSIRO, and IPCC AR6—clearly distinguished from live weather observations.
        </p>
      </header>

      {/* Headline Key Metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: '2024 Surface Anomaly', value: '+1.28 °C', detail: 'Relative to 1951–1980 · NASA GISTEMP v4' },
          { label: '2024 Mean CO₂', value: '424.6 ppm', detail: 'Up from 316.9 ppm in 1960 · NOAA GML' },
          { label: 'Global Sea Level Rise', value: '+254 mm', detail: 'Cumulative 1900–2024 · CSIRO/NASA' },
          { label: 'Current Ocean Rise Rate', value: '4.6 mm/yr', detail: 'More than 3× early 20th-century pace' },
        ].map((item) => (
          <div key={item.label} className="p-5 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F]">
            <p className="text-xs font-medium text-[#556B73] dark:text-[#8DA9B3]">{item.label}</p>
            <p className="text-3xl font-bold font-data text-[#087F8C] dark:text-[#65C7A5] mt-1.5">{item.value}</p>
            <p className="text-xs text-[#556B73] dark:text-[#9BB5BF] mt-1">{item.detail}</p>
          </div>
        ))}
      </section>

      <AdsterraBanner variant="320x50" slotName="climate-insights-mobile" mobileOnly />

      <div className="flex flex-col xl:flex-row xl:items-start gap-8">
        <div className="flex-1 min-w-0 space-y-12">
          {/* Three Interactive Charts */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-[#172C35] dark:text-[#EAF5F6]">Global Temperature Anomaly (1880–2024)</h2>
              <p className="text-xs text-[#556B73] dark:text-[#8DA9B3]">{CLIMATE_DATA_CITATIONS.temperature.source}</p>
            </div>
            <Link to="/tools/global-temperature-tracker" className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline whitespace-nowrap">
              Open Tracker
            </Link>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={NASA_GISTEMP_SERIES} margin={{ top: 8, right: 12, left: -14, bottom: 0 }}>
                <defs>
                  <linearGradient id="insTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F5C76B" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#F5C76B" stopOpacity={0.03} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
                <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#71838A" />
                <YAxis tick={{ fontSize: 11 }} stroke="#71838A" unit="°C" />
                <Tooltip contentStyle={{ backgroundColor: '#091D27', borderColor: '#1E3F4F', borderRadius: 10, color: '#EAF5F6', fontSize: 12 }} />
                <Area type="monotone" dataKey="anomalyC" name="Annual Anomaly (°C)" stroke="#D99B26" strokeWidth={2.2} fill="url(#insTemp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-[#172C35] dark:text-[#EAF5F6]">Atmospheric CO₂ Concentration (1960–2024)</h2>
              <p className="text-xs text-[#556B73] dark:text-[#8DA9B3]">{CLIMATE_DATA_CITATIONS.co2.source}</p>
            </div>
            <Link to="/tools/climate-change-explorer" className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline whitespace-nowrap">
              Open Explorer
            </Link>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={NOAA_CO2_SERIES} margin={{ top: 8, right: 12, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="insCo2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#12A6A6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#12A6A6" stopOpacity={0.03} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
                <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#71838A" />
                <YAxis domain={[310, 435]} tick={{ fontSize: 11 }} stroke="#71838A" unit=" ppm" />
                <Tooltip contentStyle={{ backgroundColor: '#091D27', borderColor: '#1E3F4F', borderRadius: 10, color: '#EAF5F6', fontSize: 12 }} />
                <Area type="monotone" dataKey="ppm" name="CO₂ (ppm)" stroke="#087F8C" strokeWidth={2.2} fill="url(#insCo2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-[#172C35] dark:text-[#EAF5F6]">
                Observed Sea Level Rise (1900–2024) & IPCC AR6 2100 Pathways
              </h2>
              <p className="text-xs text-[#556B73] dark:text-[#8DA9B3]">{CLIMATE_DATA_CITATIONS.seaLevel.source}</p>
            </div>
            <Link to="/tools/sea-level-rise-explorer" className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline whitespace-nowrap">
              Open Sea Level Explorer
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={SEA_LEVEL_SERIES} margin={{ top: 8, right: 12, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
                  <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#71838A" />
                  <YAxis tick={{ fontSize: 11 }} stroke="#71838A" unit=" mm" />
                  <Tooltip contentStyle={{ backgroundColor: '#091D27', borderColor: '#1E3F4F', borderRadius: 10, color: '#EAF5F6', fontSize: 12 }} />
                  <Area type="monotone" dataKey="gmslMm" name="Observed GMSL (+mm)" stroke="#087F8C" fill="#12A6A6" fillOpacity={0.22} strokeWidth={2.2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={IPCC_SEA_LEVEL_PROJECTIONS} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
                  <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#71838A" />
                  <YAxis tick={{ fontSize: 11 }} stroke="#71838A" unit=" m" />
                  <Tooltip contentStyle={{ backgroundColor: '#091D27', borderColor: '#1E3F4F', borderRadius: 10, color: '#EAF5F6', fontSize: 12 }} />
                  <Line type="monotone" dataKey="ssp119Meters" name="SSP1-1.9 Low (m)" stroke="#65C7A5" strokeWidth={2.2} />
                  <Line type="monotone" dataKey="ssp245Meters" name="SSP2-4.5 Mid (m)" stroke="#12A6A6" strokeWidth={2.2} />
                  <Line type="monotone" dataKey="ssp585Meters" name="SSP5-8.5 High (m)" stroke="#F5C76B" strokeWidth={2.2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
          </section>

          <AdsterraBanner variant="300x250" slotName="climate-insights-mid" />

          {/* Editorial Climate Briefings */}
          <section className="space-y-6">
        <h2 className="text-2xl font-bold text-[#172C35] dark:text-[#EAF5F6]">Scientific Briefings</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              img: SITE_MEDIA.articleOcean,
              title: 'Oceans Absorb Over 90% of Excess Planetary Heat',
              body: 'Because seawater has far higher heat capacity than air, ocean warming acts as both a thermal buffer and the primary driver of thermal sea level expansion and marine heatwaves.',
              to: '/tools/climate-data-visualizer',
              cta: 'Visualize Climate Series',
            },
            {
              img: SITE_MEDIA.articleRenewable,
              title: 'Decarbonizing Electricity Lowers Household Emissions',
              body: 'Grid carbon intensity spans nearly an order of magnitude worldwide—from under 0.10 kg CO₂/kWh in hydro-rich regions to over 0.70 kg CO₂/kWh in coal-heavy grids.',
              to: '/tools/carbon-footprint-calculator',
              cta: 'Estimate Carbon Footprint',
            },
            {
              img: SITE_MEDIA.articleGlacier,
              title: 'Arctic Amplification Accelerates High-Latitude Warming',
              body: 'Melting snow and sea ice expose darker ocean and tundra surfaces that absorb more sunlight, causing high-latitude regions like Svalbard to warm two to three times faster than the global mean.',
              to: '/tools/climate-comparison',
              cta: 'Compare City Climates',
            },
          ].map((card) => (
            <article key={card.title} className="rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] overflow-hidden flex flex-col">
              <ResilientImage src={card.img.src} alt={card.img.alt} className="w-full aspect-[4/3] object-cover" />
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-[#172C35] dark:text-[#EAF5F6]">{card.title}</h3>
                  <p className="text-sm text-[#556B73] dark:text-[#9BB5BF] leading-relaxed">{card.body}</p>
                </div>
                <Link to={card.to} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline">
                  <span>{card.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
          </section>

          <AdsterraNativeBanner slotName="climate-insights-native" />
        </div>

        {/* Tall Desktop Sidebar (160x600) alongside long-form charts & scientific briefings */}
        <div className="hidden xl:block w-[196px] shrink-0 xl:sticky xl:top-24">
          <AdsterraBanner variant="160x600" slotName="climate-insights-desktop-sidebar" desktopOnly />
        </div>
      </div>
    </div>
  );
}
