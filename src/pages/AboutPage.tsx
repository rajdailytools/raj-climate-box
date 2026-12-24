import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Database,
  ExternalLink,
  Globe2,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NetworkSection } from '../components/NetworkSection';
import { ResilientImage } from '../components/ResilientImage';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { SITE_MEDIA } from '../assets/media';
import { TOOLS_CATALOG } from '../tools/toolsCatalog';
import { CLIMATE_GUIDES } from '../data/guides';
import { PARENT_NETWORK, RAJTOOLBOX_NETWORK } from '../data/network';

export function AboutPage() {
  const jsonLd = useMemo(
    () =>
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
      ]),
    []
  );

  useSeo({
    title: 'About RajClimateBox – Mission, Data Principles & Network | RajToolBox Network',
    description: `Learn about RajClimateBox, part of RajToolBox Network founded by Raj Singh Sengar (B.Sc. Physics). Explore ${TOOLS_CATALOG.length} weather, climate, air quality, and environmental tools plus ${CLIMATE_GUIDES.length} educational guides.`,
    canonicalPath: '/about',
    jsonLd,
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

      <header className="space-y-4 max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#00E5FF]">
          About RajClimateBox · Part of {PARENT_NETWORK.name}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-tight">
          Explore Weather. Understand Climate. Measure Impact.
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
          RajClimateBox (<span className="font-semibold text-[#0F172A] dark:text-white">www.rajclimatebox.online</span>) is an international weather, climate, air quality, environmental data, and sustainability platform featuring{' '}
          <strong className="text-[#0F172A] dark:text-white">{TOOLS_CATALOG.length} working browser-based tools</strong> and{' '}
          <strong className="text-[#0F172A] dark:text-white">{CLIMATE_GUIDES.length} educational reference guides</strong>.
        </p>
      </header>

      <div className="rounded-[2rem] overflow-hidden border border-[#CBD5E1] dark:border-[#38BDF8]/30 bg-[#080E3B] shadow-xl">
        <ResilientImage
          src={SITE_MEDIA.heroEarth.src}
          alt={SITE_MEDIA.heroEarth.alt}
          className="w-full aspect-[16/7] object-cover"
        />
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 sm:p-7 rounded-3xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 shadow-md space-y-3">
          <div className="flex items-center gap-2.5 text-[#2563EB] dark:text-[#00E5FF]">
            <Globe2 className="w-5 h-5" aria-hidden="true" />
            <h2 className="font-display text-xl font-extrabold text-[#0F172A] dark:text-white">Our Mission</h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            Everyday weather planning, environmental learning, and sustainability decisions should rely on transparent formulas, clear units, and honest data boundaries—never guesswork. RajClimateBox delivers fast, distraction-free tools for live weather, 7–15 day forecasts, air quality (AQI), heat stress, temperature conversion, solar energy, water conservation, carbon footprint estimates, and climate analysis.
          </p>
        </div>

        <div className="p-6 sm:p-7 rounded-3xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 shadow-md space-y-4">
          <div className="flex items-center gap-2.5 text-[#2563EB] dark:text-[#00E5FF]">
            <Compass className="w-5 h-5" aria-hidden="true" />
            <h2 className="font-display text-xl font-extrabold text-[#0F172A] dark:text-white">
              Founder &amp; {PARENT_NETWORK.name}
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            RajClimateBox is part of the{' '}
            <a
              href={PARENT_NETWORK.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#2563EB] dark:text-[#00E5FF] hover:underline"
            >
              {PARENT_NETWORK.name}
            </a>{' '}
            ({RAJTOOLBOX_NETWORK.length} specialized online tool websites), founded by{' '}
            <strong className="text-[#0F172A] dark:text-white">Raj Singh Sengar</strong> (B.Sc. Physics).
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/about-founder"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] dark:text-[#FACC15] hover:underline"
            >
              <UserCheck className="w-4 h-4" />
              <span>Read Founder Profile</span>
            </Link>
            <a
              href={PARENT_NETWORK.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#475569] dark:text-[#CBD5E1] hover:text-[#2563EB] dark:hover:text-[#00E5FF]"
            >
              <span>Visit RajToolBox.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Scientific Transparency: Distinguishing Data Types */}
      <section className="p-6 sm:p-8 rounded-3xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 shadow-md space-y-6">
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-extrabold text-[#0F172A] dark:text-white">
            Data Transparency &amp; Scientific Boundaries
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#CBD5E1]">
            We keep every tool clearly labeled so users can distinguish live meteorological data, multi-decade climate records, scientific equations, and educational estimates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#080E3B]/70 border border-[#CBD5E1]/70 dark:border-[#38BDF8]/20 space-y-2">
            <p className="font-display font-bold text-[#0F172A] dark:text-white">Weather vs. Climate</p>
            <p className="text-xs">
              Weather tools track short-term atmospheric conditions and 7–15 day forecasts. Climate tools analyze long-term averages, anomalies, and multi-decade environmental trends.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#080E3B]/70 border border-[#CBD5E1]/70 dark:border-[#38BDF8]/20 space-y-2">
            <p className="font-display font-bold text-[#0F172A] dark:text-white">Observations vs. Archives</p>
            <p className="text-xs">
              Live conditions and air quality come from Open-Meteo and CAMS APIs. Historical datasets (NASA GISS, NOAA, CSIRO, IPCC, WMO) are labeled as periodic archives, never live streams.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#080E3B]/70 border border-[#CBD5E1]/70 dark:border-[#38BDF8]/20 space-y-2">
            <p className="font-display font-bold text-[#0F172A] dark:text-white">Formulas vs. Estimates</p>
            <p className="text-xs">
              Unit converters and thermodynamic formulas (Magnus-Tetens dew point, heat index, wind chill) use exact equations. Carbon, water, and solar calculators provide modeled estimates.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#080E3B]/70 border border-[#CBD5E1]/70 dark:border-[#38BDF8]/20 space-y-2">
            <p className="font-display font-bold text-[#0F172A] dark:text-white">User-Provided Inputs</p>
            <p className="text-xs">
              Emission factors, utility bills, roof area, and appliance wattage can be adjusted with your local figures. Values are computed locally inside your browser.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
          <div className="flex items-start gap-3">
            <Database className="w-5 h-5 text-[#2563EB] dark:text-[#00E5FF] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-[#0F172A] dark:text-white">Authoritative Public Sources</p>
              <p className="text-xs sm:text-sm mt-1">
                Meteorological dashboards and forecast endpoints rely on Open-Meteo (open-meteo.com) and Copernicus Atmosphere Monitoring Service (CAMS) air quality models, alongside published historical climate datasets.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-[#4ADE80] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-[#0F172A] dark:text-white">Non-Emergency Educational Use</p>
              <p className="text-xs sm:text-sm mt-1">
                RajClimateBox supplements—and never replaces—official national meteorological agencies, aviation briefings, or emergency storm alerts. Always follow local authority guidance during severe weather.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-[#E2E8F0] dark:border-white/10 flex flex-wrap items-center gap-3">
          <Link
            to="/all-tools"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] hover:brightness-110 text-white text-sm font-bold transition shadow-md"
          >
            <span>Explore All {TOOLS_CATALOG.length} Tools</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/guides"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#CBD5E1] dark:border-[#38BDF8]/35 bg-white dark:bg-[#080E3B] text-sm font-bold text-[#0F172A] dark:text-white hover:border-[#2563EB] dark:hover:border-[#00E5FF]"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Read {CLIMATE_GUIDES.length} Guides</span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#CBD5E1] dark:border-[#38BDF8]/35 bg-white dark:bg-[#080E3B] text-sm font-bold text-[#0F172A] dark:text-white hover:border-[#2563EB] dark:hover:border-[#00E5FF]"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </section>

      <NetworkSection compactHeading />
    </div>
  );
}
