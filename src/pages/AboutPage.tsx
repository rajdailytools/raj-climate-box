import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Database, Globe2, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { SITE_MEDIA } from '../assets/media';
import { ResilientImage } from '../components/ResilientImage';
import { TOOLS_CATALOG } from '../tools/toolsCatalog';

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
    title: 'About RajClimateBox – Mission & Founder | RajToolBox Network',
    description:
      'Learn about RajClimateBox, founded and owned by Raj Singh Sengar as part of the RajToolBox Network to provide free climate, weather, environment, and sustainability tools.',
    canonicalPath: '/about',
    jsonLd,
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

      <header className="space-y-4">
        <p className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16]">
          About RajClimateBox · Part of RajToolBox Network
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#163326] dark:text-[#E8F4ED]">
          Understand Climate. Measure Impact. Act Smarter.
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9]">
          RajClimateBox (rajclimatebox.online) is an international, tools-only climate, weather, environment, and sustainability platform featuring {TOOLS_CATALOG.length} free calculators and live atmospheric instruments across 10 country editions.
        </p>
      </header>

      <div className="rounded-2xl overflow-hidden border border-[#D2E7DC] dark:border-[#214034] bg-[#0B1712]">
        <ResilientImage
          src={SITE_MEDIA.heroEarth.src}
          alt={SITE_MEDIA.heroEarth.alt}
          className="w-full aspect-[16/7] object-cover"
        />
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-3">
          <div className="flex items-center gap-2 text-[#15803D] dark:text-[#84CC16]">
            <Globe2 className="w-5 h-5" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#163326] dark:text-[#E8F4ED]">Our Mission</h2>
          </div>
          <p className="text-sm leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9]">
            Everyday climate and sustainability decisions should rely on clear equations, transparent assumptions, and honest units—not guesswork. RajClimateBox delivers fast, distraction-free browser tools for temperature, carbon footprint, home energy, solar savings, water conservation, recycling, and live weather.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-3">
          <div className="flex items-center gap-2 text-[#15803D] dark:text-[#84CC16]">
            <Compass className="w-5 h-5" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#163326] dark:text-[#E8F4ED]">Founder & RajToolBox Network</h2>
          </div>
          <p className="text-sm leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9]">
            RajClimateBox was founded and is owned by <strong>Raj Singh Sengar</strong> as part of the <strong>RajToolBox Network</strong>—a growing family of fast, focused, international web utility platforms built with consistent design quality and accessible everyday tools.
          </p>
        </div>
      </section>

      <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-6">
        <h2 className="text-xl font-bold text-[#163326] dark:text-[#E8F4ED]">Our Data & Accuracy Commitments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#4F6B5D] dark:text-[#9DB8A9] leading-relaxed">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#163326] dark:text-[#E8F4ED] font-semibold">
              <Database className="w-4 h-4 text-[#15803D] dark:text-[#84CC16]" aria-hidden="true" />
              <span>Transparent Sourcing</span>
            </div>
            <p>
              Live weather observations and forecasts come from the Open-Meteo API, while long-term climate charts reference published NASA GISS, NOAA Global Monitoring Laboratory, CSIRO, IPCC AR6, and WMO datasets. Periodic historical archives are never labelled as live streams.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#163326] dark:text-[#E8F4ED] font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#15803D] dark:text-[#84CC16]" aria-hidden="true" />
              <span>Editable Factors & Honest Estimates</span>
            </div>
            <p>
              We do not fabricate country-specific emission factors, fake reviews, or local policies. Every carbon footprint, utility cost, and recycling estimator exposes editable assumptions so you can input real local figures and understand clear estimation boundaries.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-[#E3F0E8] dark:border-[#1B352A] flex flex-wrap items-center gap-4">
          <Link
            to="/all-tools"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors"
          >
            <span>Explore All {TOOLS_CATALOG.length} Tools</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#D2E7DC] dark:border-[#214034] text-sm font-semibold text-[#163326] dark:text-[#E8F4ED] hover:border-[#15803D]"
          >
            <span>Contact RajClimateBox</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
