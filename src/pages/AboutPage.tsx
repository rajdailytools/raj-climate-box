import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Database, Globe2, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { SITE_MEDIA } from '../assets/media';
import { ResilientImage } from '../components/ResilientImage';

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
      'Learn about RajClimateBox, founded by Raj Singh as part of the RajToolBox Network to make weather intelligence, climate datasets, and environmental calculators accessible to everyone.',
    canonicalPath: '/about',
    jsonLd,
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

      <header className="space-y-4">
        <p className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]">
          About RajClimateBox · Part of RajToolBox Network
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172C35] dark:text-[#EAF5F6]">
          Making Weather Intelligence and Climate Data Clear, Open, and Practical
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-[#556B73] dark:text-[#9BB5BF]">
          RajClimateBox (rajclimatebox.online) is an independent web platform built to bring live weather diagnostics, verified historical climate records, and 25 transparent environmental calculators together in a calm, distraction-free interface.
        </p>
      </header>

      <div className="rounded-2xl overflow-hidden border border-[#DFEBEB] dark:border-[#1E3F4F] bg-[#091D27]">
        <ResilientImage
          src={SITE_MEDIA.heroEarth.src}
          alt={SITE_MEDIA.heroEarth.alt}
          className="w-full aspect-[16/7] object-cover"
        />
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-3">
          <div className="flex items-center gap-2 text-[#087F8C] dark:text-[#65C7A5]">
            <Globe2 className="w-5 h-5" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#172C35] dark:text-[#EAF5F6]">Our Mission</h2>
          </div>
          <p className="text-sm leading-relaxed text-[#556B73] dark:text-[#9BB5BF]">
            Weather apps often hide the physics behind forecasts, while scientific climate datasets can be difficult for students, educators, and everyday citizens to explore. RajClimateBox bridges that gap by pairing live meteorological APIs with clearly explained equations, worked examples, and honest citations.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-3">
          <div className="flex items-center gap-2 text-[#087F8C] dark:text-[#65C7A5]">
            <Compass className="w-5 h-5" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#172C35] dark:text-[#EAF5F6]">Founder & RajToolBox Network</h2>
          </div>
          <p className="text-sm leading-relaxed text-[#556B73] dark:text-[#9BB5BF]">
            RajClimateBox was founded in India by <strong>Raj Singh</strong> as part of the <strong>RajToolBox Network</strong>—an independent collection of focused web utility platforms designed around speed, clarity, responsive design, and accessible everyday tools.
          </p>
        </div>
      </section>

      <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-6">
        <h2 className="text-xl font-bold text-[#172C35] dark:text-[#EAF5F6]">Our Data & Accuracy Commitments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#556B73] dark:text-[#9BB5BF] leading-relaxed">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#172C35] dark:text-[#EAF5F6] font-semibold">
              <Database className="w-4 h-4 text-[#087F8C] dark:text-[#65C7A5]" aria-hidden="true" />
              <span>Transparent Sourcing</span>
            </div>
            <p>
              Live weather observations and forecasts come from the Open-Meteo API, while long-term climate charts reference published NASA GISS, NOAA Global Monitoring Laboratory, CSIRO, IPCC AR6, and WMO datasets. We never pass off periodic historical archives as live streams.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#172C35] dark:text-[#EAF5F6] font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#087F8C] dark:text-[#65C7A5]" aria-hidden="true" />
              <span>Clear Estimates vs. Measurements</span>
            </div>
            <p>
              Exact unit conversions and astronomical ephemeris equations are clearly distinguished from activity-based environmental footprint estimates (such as carbon, water, or tree sequestration calculators), with assumptions and limitations explained on every tool page.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-[#EDF5F5] dark:border-[#183847] flex flex-wrap items-center gap-4">
          <Link
            to="/all-tools"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#087F8C] hover:bg-[#066873] text-white text-sm font-semibold transition-colors"
          >
            <span>Explore All 25 Tools</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#DFEBEB] dark:border-[#1E3F4F] text-sm font-semibold text-[#172C35] dark:text-[#EAF5F6] hover:border-[#087F8C]"
          >
            <span>Contact RajClimateBox</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
