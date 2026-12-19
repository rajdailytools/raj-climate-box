import React, { useMemo } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';

function LegalShell({
  kicker,
  title,
  updated,
  children,
}: {
  kicker: string;
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: title }]} />
      <header className="space-y-2 border-b border-[#D2E7DC] dark:border-[#214034] pb-6">
        <p className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16]">{kicker}</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#163326] dark:text-[#E8F4ED]">
          {title}
        </h1>
        <p className="text-xs text-[#4F6B5D] dark:text-[#8AA697]">
          RajClimateBox (rajclimatebox.online) · Last updated: {updated}
        </p>
      </header>
      <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9]">
        {children}
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  const jsonLd = useMemo(
    () =>
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy-policy' },
      ]),
    []
  );

  useSeo({
    title: 'Privacy Policy | RajClimateBox',
    description: 'Read how RajClimateBox handles browser preferences, optional geolocation permissions, and third-party weather API requests.',
    canonicalPath: '/privacy-policy',
    jsonLd,
  });

  return (
    <LegalShell kicker="Legal & Privacy" title="Privacy Policy" updated="December 2026">
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#163326] dark:text-[#E8F4ED]">1. Local-First Tool Execution</h2>
        <p>
          All 49 calculators, converters, and interactive climate tools on RajClimateBox run directly inside your web browser. Numerical values you enter into temperature, carbon footprint, water, energy, recycling, or pressure calculators are processed locally and are not transmitted to or stored on a RajClimateBox database.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#163326] dark:text-[#E8F4ED]">2. Optional Browser Geolocation</h2>
        <p>
          If you explicitly click “Use My Location” on the Live Weather Dashboard, your browser asks for your permission to read approximate latitude and longitude coordinates. Those coordinates are sent solely to the Open-Meteo meteorological API to fetch local conditions and are never sold or logged in user accounts.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#163326] dark:text-[#E8F4ED]">3. Local Storage Preferences</h2>
        <p>
          RajClimateBox stores your light/dark theme preference and any optional preferred country you manually select in browser localStorage so the interface remembers your choices across visits. You can clear these preferences anytime.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#163326] dark:text-[#E8F4ED]">4. Third-Party Meteorological APIs</h2>
        <p>
          City searches, live weather dashboards, 7-day forecasts, and historical weather archive queries connect directly to Open-Meteo (open-meteo.com). Standard network metadata such as IP address and requested coordinates are subject to Open-Meteo’s published privacy practices.
        </p>
      </section>
    </LegalShell>
  );
}

export function TermsPage() {
  const jsonLd = useMemo(
    () =>
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Terms and Conditions', path: '/terms-and-conditions' },
      ]),
    []
  );

  useSeo({
    title: 'Terms and Conditions | RajClimateBox',
    description: 'Terms and conditions governing the use of RajClimateBox weather dashboards, climate visualizations, and environmental calculators.',
    canonicalPath: '/terms-and-conditions',
    jsonLd,
  });

  return (
    <LegalShell kicker="Legal" title="Terms and Conditions" updated="December 2026">
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#163326] dark:text-[#E8F4ED]">1. Acceptance of Terms</h2>
        <p>
          By accessing RajClimateBox (https://rajclimatebox.online), part of the RajToolBox Network, you agree to use its tools, charts, and calculators for lawful informational and educational purposes.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#163326] dark:text-[#E8F4ED]">2. Informational & Educational Scope</h2>
        <p>
          RajClimateBox provides weather data, historical climate visualizations, and mathematical calculators “as is” without warranty of uninterrupted availability or absolute precision. You are responsible for verifying critical values against official national meteorological agencies or licensed engineers.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#163326] dark:text-[#E8F4ED]">3. Intellectual Property & Attribution</h2>
        <p>
          The RajClimateBox brand identity, interface architecture, and original copy belong to RajClimateBox / RajToolBox Network. Public meteorological and climate datasets remain credited to their respective institutional providers (Open-Meteo, NASA GISS, NOAA, CSIRO, IPCC, and WMO).
        </p>
      </section>
    </LegalShell>
  );
}

export function DisclaimerPage() {
  const jsonLd = useMemo(
    () =>
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Weather & Environmental Disclaimer', path: '/disclaimer' },
      ]),
    []
  );

  useSeo({
    title: 'Scientific & Weather Disclaimer | RajClimateBox',
    description: 'Important disclaimer explaining forecast uncertainty, environmental estimate assumptions, and non-emergency use of RajClimateBox tools.',
    canonicalPath: '/disclaimer',
    jsonLd,
  });

  return (
    <LegalShell kicker="Scientific Transparency" title="Weather & Environmental Disclaimer" updated="December 2026">
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#163326] dark:text-[#E8F4ED]">1. Weather Forecast Uncertainty & Emergency Safety</h2>
        <p>
          Meteorological forecasts, UV predictions, heat index readings, and wind chill outputs displayed on RajClimateBox are informational only and inherently contain model uncertainty. Never rely solely on this website for life-safety decisions, aviation flight dispatch, maritime navigation, or severe storm warnings—always consult your official national weather agency and local emergency alerts.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#163326] dark:text-[#E8F4ED]">2. Estimates vs. Scientific Measurements</h2>
        <p>
          Environmental calculators—including the Carbon Footprint Calculator, Water Footprint Calculator, Household Energy Calculator, Solar Radiation Calculator, and Tree Carbon Offset Calculator—produce educational estimates based on published regional or global average factors. They do not represent metered utility audits, certified greenhouse gas inventories, or guaranteed photovoltaic engineering yields.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#163326] dark:text-[#E8F4ED]">3. Historical Climate Datasets vs. Live Data</h2>
        <p>
          Global temperature anomaly records (NASA GISS), Mauna Loa CO₂ records (NOAA), sea level records (CSIRO/NASA), and 30-year city climate normals (WMO) are historical periodically updated datasets or IPCC scenario projections. They are clearly labelled as such and are never presented as live sensor streams.
        </p>
      </section>
    </LegalShell>
  );
}
