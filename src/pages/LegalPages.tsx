import React, { useMemo } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { TOOLS_CATALOG } from '../tools/toolsCatalog';
import { CONTACT_EMAIL, PARENT_NETWORK } from '../data/network';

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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: title }]} />
      <header className="space-y-2 border-b border-[#CBD5E1] dark:border-[#38BDF8]/25 pb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#00E5FF]">
          {kicker}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
          {title}
        </h1>
        <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
          RajClimateBox (www.rajclimatebox.online) · Part of {PARENT_NETWORK.name} · Last updated: {updated}
        </p>
      </header>
      <div className="p-6 sm:p-8 rounded-3xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 shadow-md space-y-6 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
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
    description:
      'Read how RajClimateBox handles browser preferences, optional geolocation permissions, saved tools, and third-party weather and air quality API requests.',
    canonicalPath: '/privacy-policy',
    jsonLd,
  });

  return (
    <LegalShell kicker="Legal & Privacy" title="Privacy Policy" updated="December 2026">
      <section className="space-y-2">
        <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
          1. Local-First Tool Execution
        </h2>
        <p>
          All {TOOLS_CATALOG.length} calculators, converters, and interactive climate tools on RajClimateBox run directly inside your web browser. Numerical values you enter into temperature, carbon footprint, water, energy, recycling, or pressure calculators are processed locally and are not stored in a RajClimateBox user database.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
          2. Optional Browser Geolocation
        </h2>
        <p>
          If you explicitly click “Use My Location” inside a weather or air quality tool, your browser asks permission to read approximate latitude and longitude coordinates. Those coordinates are sent solely to the meteorological API to fetch local conditions and are never stored in user accounts or sold.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
          3. Local Storage Preferences
        </h2>
        <p>
          RajClimateBox stores your light/dark theme preference and your bookmarked Saved Tools list inside browser localStorage so the interface remembers your choices across visits. You can clear these preferences anytime from your browser settings.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
          4. Third-Party Meteorological &amp; Advertising Services
        </h2>
        <p>
          City searches, live weather dashboards, 7–15 day forecasts, air quality (CAMS) queries, and historical weather archive requests connect directly to Open-Meteo (open-meteo.com). Standard network metadata such as IP address and requested coordinates are subject to Open-Meteo’s published privacy practices. Third-party advertising scripts embedded on the site may use standard cookies or identifiers according to their respective privacy policies.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
          5. Contact Regarding Privacy
        </h2>
        <p>
          For privacy questions regarding RajClimateBox, email{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-[#2563EB] dark:text-[#00E5FF] hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
          .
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
    description:
      'Terms and conditions governing the use of RajClimateBox weather dashboards, climate guides, visualizations, and environmental calculators.',
    canonicalPath: '/terms-and-conditions',
    jsonLd,
  });

  return (
    <LegalShell kicker="Legal" title="Terms and Conditions" updated="December 2026">
      <section className="space-y-2">
        <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing RajClimateBox (https://www.rajclimatebox.online/), part of the{' '}
          <a
            href={PARENT_NETWORK.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#2563EB] dark:text-[#00E5FF] hover:underline"
          >
            {PARENT_NETWORK.name}
          </a>
          , you agree to use its tools, charts, guides, and calculators for lawful informational and educational purposes.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
          2. Informational &amp; Educational Scope
        </h2>
        <p>
          RajClimateBox provides weather data, air quality readings, educational guides, historical climate visualizations, and mathematical calculators “as is” without warranty of uninterrupted availability or absolute precision. You are responsible for verifying critical values against official national meteorological agencies or licensed engineers.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
          3. Intellectual Property &amp; Attribution
        </h2>
        <p>
          The RajClimateBox brand identity, interface architecture, educational guides, and original copy belong to RajClimateBox / {PARENT_NETWORK.name}. Public meteorological and climate datasets remain credited to their respective institutional providers (Open-Meteo, CAMS, NASA GISS, NOAA, CSIRO, IPCC, and WMO).
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
          4. Contact
        </h2>
        <p>
          Questions regarding these terms may be sent to{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-[#2563EB] dark:text-[#00E5FF] hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
          .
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
    description:
      'Important disclaimer explaining forecast uncertainty, air quality modeling, environmental estimate assumptions, and non-emergency use of RajClimateBox tools.',
    canonicalPath: '/disclaimer',
    jsonLd,
  });

  return (
    <LegalShell
      kicker="Scientific Transparency"
      title="Weather & Environmental Disclaimer"
      updated="December 2026"
    >
      <section className="space-y-2">
        <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
          1. Weather Forecast Uncertainty &amp; Emergency Safety
        </h2>
        <p>
          Meteorological forecasts, air quality indices, UV predictions, heat index readings, and wind chill outputs displayed on RajClimateBox are informational only and inherently contain model uncertainty. Never rely solely on this website for life-safety decisions, aviation flight dispatch, maritime navigation, or severe storm warnings—always consult your official national weather agency and local emergency alerts.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
          2. Estimates vs. Scientific Measurements
        </h2>
        <p>
          Environmental calculators—including the Carbon Footprint Calculator, Water Footprint Calculator, Household Energy Calculator, Solar Radiation Calculator, and Tree Carbon Offset Calculator—produce educational estimates based on published regional or global average factors. They do not represent metered utility audits, certified greenhouse gas inventories, or guaranteed photovoltaic engineering yields.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
          3. Historical Climate Datasets vs. Live Data
        </h2>
        <p>
          Global temperature anomaly records (NASA GISS), Mauna Loa CO₂ records (NOAA), sea level records (CSIRO/NASA), and 30-year city climate normals (WMO) are historical periodically updated datasets or IPCC scenario projections. They are clearly labeled as such and are never presented as live sensor streams.
        </p>
      </section>
    </LegalShell>
  );
}
