import { TOOLS_CATALOG, ToolCategoryId } from '../tools/toolsCatalog';
import { getPublishedArticles } from '../data/climateArticles';

export const SITE_ORIGIN = 'https://rajclimatebox.online';

export interface CategoryPageDefinition {
  id: ToolCategoryId;
  slug: string;
  path: string;
  name: string;
  headline: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  highlights: string[];
  updatedAt: string;
}

export const CATEGORY_PAGES: CategoryPageDefinition[] = [
  {
    id: 'weather',
    slug: 'weather-tools',
    path: '/category/weather-tools',
    name: 'Weather Tools & Guides',
    headline: 'Live Weather, Forecasts & Atmospheric Comfort Calculators',
    seoTitle: 'Weather Tools – Live Weather, Forecasts & Thermal Calculators | RajClimateBox',
    seoDescription:
      'Access 10 free online weather tools including Live Weather Checker, 7-Day Forecast, Temperature Converter, Heat Index, Dew Point, Wind Chill, UV Index, and Weather History.',
    intro:
      'Inspect real-time global observations via Open-Meteo and compute accurate thermal comfort, humidity, condensation, UV safety, and precipitation catchment metrics.',
    highlights: [
      'Real-time Open-Meteo meteorological observations and 7-day daily forecasts.',
      'Verified NOAA Heat Index, NWS Wind Chill, and Magnus-Tetens Dew Point equations.',
      'Historical ERA5 daily weather archives spanning back decades.',
    ],
    updatedAt: '2026-12-15',
  },
  {
    id: 'climate',
    slug: 'climate-tools',
    path: '/category/climate-tools',
    name: 'Climate Change & Global Warming Tools',
    headline: 'Global Temperature, CO₂, Sea Level & City Climate Explorers',
    seoTitle: 'Climate Change Tools – Global Warming, CO₂ & Sea Level Data | RajClimateBox',
    seoDescription:
      'Explore published NASA GISTEMP global temperature records, NOAA Mauna Loa CO₂ concentrations, sea level projections, and 30-year WMO city climate comparisons.',
    intro:
      'Analyze multi-decade planetary records from NASA GISS, NOAA Global Monitoring Laboratory, CSIRO, IPCC AR6, and World Meteorological Organization 30-year normals.',
    highlights: [
      '144 years of NASA GISTEMP v4 global surface temperature anomalies.',
      'NOAA Mauna Loa CO₂ and methane records paired with IPCC radiative forcing.',
      'Side-by-side 30-year WMO monthly climate comparisons for global cities.',
    ],
    updatedAt: '2026-12-15',
  },
  {
    id: 'environment',
    slug: 'environmental-calculators',
    path: '/category/environmental-calculators',
    name: 'Environment & Renewable Energy Calculators',
    headline: 'Carbon, Water, Household Energy & Solar Irradiance Estimators',
    seoTitle: 'Environmental Calculators – Carbon, Water, Energy & Solar | RajClimateBox',
    seoDescription:
      'Estimate annual carbon footprint, direct and virtual water usage, household electricity cost and CO₂, solar insolation, and tree carbon offsets with transparent assumptions.',
    intro:
      'Model household sustainability and renewable solar potential using published IEA, EPA, DEFRA, and Water Footprint Network reference factors with clear estimation boundaries.',
    highlights: [
      'Transparent regional electricity grid carbon factors and activity breakdowns.',
      'Clear-sky and cloud-attenuated solar insolation & PV output modeling.',
      'Honest distinction between educational estimates and metered audits.',
    ],
    updatedAt: '2026-12-15',
  },
  {
    id: 'utilities',
    slug: 'science-utilities',
    path: '/category/science-utilities',
    name: 'Weather Education & Science Utilities',
    headline: 'Precision Wind, Pressure, Solar Ephemeris & Meteorological Converters',
    seoTitle: 'Weather & Science Utilities – Wind, Pressure & Solar Calculators | RajClimateBox',
    seoDescription:
      'Convert wind speed with Beaufort force, atmospheric pressure with ISA altitude, astronomical sunrise/sunset, daylight hours, and all meteorological units.',
    intro:
      'Exact SI, NIST, WMO, and NOAA astronomical utility tools designed for students, educators, aviators, hikers, and weather enthusiasts.',
    highlights: [
      'Exact SI and imperial unit conversions across 6 meteorological dimensions.',
      'NOAA astronomical sunrise, sunset, solar noon, and 12-month daylight curves.',
      'Beaufort Wind Force scale and International Standard Atmosphere altitude estimates.',
    ],
    updatedAt: '2026-12-15',
  },
];

export function getCategoryPageBySlug(slug: string): CategoryPageDefinition | undefined {
  return CATEGORY_PAGES.find((c) => c.slug === slug);
}

export function getCategoryPageById(id: ToolCategoryId): CategoryPageDefinition | undefined {
  return CATEGORY_PAGES.find((c) => c.id === id);
}

export interface SitemapUrlEntry {
  path: string;
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
  section: 'core' | 'category' | 'tool' | 'guide' | 'trust';
  title: string;
}

const DEFAULT_LASTMOD = '2026-12-15';

// Single source of truth for EVERY public indexable URL on RajClimateBox.online.
// Explicitly excludes 404 routes, drafts, private/admin/internal API paths, and duplicates.
export function getIndexableSitemapEntries(): SitemapUrlEntry[] {
  const rawEntries: SitemapUrlEntry[] = [
    // Core public pages
    {
      path: '/',
      loc: `${SITE_ORIGIN}/`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: 'daily',
      priority: '1.0',
      section: 'core',
      title: 'Homepage – Live Weather & Climate Hub',
    },
    {
      path: '/all-tools',
      loc: `${SITE_ORIGIN}/all-tools`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: 'weekly',
      priority: '0.9',
      section: 'core',
      title: 'All 25 Weather, Climate & Environmental Tools',
    },
    {
      path: '/climate-insights',
      loc: `${SITE_ORIGIN}/climate-insights`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: 'weekly',
      priority: '0.9',
      section: 'core',
      title: 'Climate Insights & Global Observatory',
    },
    {
      path: '/guides',
      loc: `${SITE_ORIGIN}/guides`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: 'weekly',
      priority: '0.8',
      section: 'core',
      title: 'Weather & Climate Guides',
    },
    {
      path: '/sitemap',
      loc: `${SITE_ORIGIN}/sitemap`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: 'weekly',
      priority: '0.5',
      section: 'core',
      title: 'HTML Sitemap',
    },

    // Public category pages
    ...CATEGORY_PAGES.map((cat) => ({
      path: cat.path,
      loc: `${SITE_ORIGIN}${cat.path}`,
      lastmod: cat.updatedAt,
      changefreq: 'weekly' as const,
      priority: '0.8',
      section: 'category' as const,
      title: cat.name,
    })),

    // Published climate guides & articles
    ...getPublishedArticles().map((article) => ({
      path: article.path,
      loc: `${SITE_ORIGIN}${article.path}`,
      lastmod: article.updatedAt,
      changefreq: 'monthly' as const,
      priority: '0.8',
      section: 'guide' as const,
      title: article.title,
    })),

    // All 25 published interactive tools
    ...TOOLS_CATALOG.map((tool) => ({
      path: tool.path,
      loc: `${SITE_ORIGIN}${tool.path}`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: tool.dataNature === 'Live Meteorological API' ? ('daily' as const) : ('monthly' as const),
      priority: tool.popular ? '0.9' : '0.8',
      section: 'tool' as const,
      title: tool.name,
    })),

    // Trust & legal pages
    {
      path: '/about',
      loc: `${SITE_ORIGIN}/about`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: 'monthly',
      priority: '0.6',
      section: 'trust',
      title: 'About Us',
    },
    {
      path: '/contact',
      loc: `${SITE_ORIGIN}/contact`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: 'monthly',
      priority: '0.6',
      section: 'trust',
      title: 'Contact Us',
    },
    {
      path: '/privacy-policy',
      loc: `${SITE_ORIGIN}/privacy-policy`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: 'yearly',
      priority: '0.4',
      section: 'trust',
      title: 'Privacy Policy',
    },
    {
      path: '/terms-and-conditions',
      loc: `${SITE_ORIGIN}/terms-and-conditions`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: 'yearly',
      priority: '0.4',
      section: 'trust',
      title: 'Terms and Conditions',
    },
    {
      path: '/disclaimer',
      loc: `${SITE_ORIGIN}/disclaimer`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: 'yearly',
      priority: '0.4',
      section: 'trust',
      title: 'Scientific & Weather Disclaimer',
    },
  ];

  // Deduplicate by canonical loc and filter out any accidental internal/invalid paths
  const seen = new Set<string>();
  const blockedPrefixes = ['/admin', '/login', '/api', '/preview', '/draft', '/404'];

  return rawEntries.filter((entry) => {
    if (!entry.loc.startsWith(`${SITE_ORIGIN}/`)) return false;
    if (blockedPrefixes.some((p) => entry.path.startsWith(p))) return false;
    if (seen.has(entry.loc)) return false;
    seen.add(entry.loc);
    return true;
  });
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildSitemapXml(entries: SitemapUrlEntry[] = getIndexableSitemapEntries()): string {
  const urlNodes = entries
    .map(
      (entry) =>
        `  <url>\n` +
        `    <loc>${escapeXml(entry.loc)}</loc>\n` +
        `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>\n` +
        `    <changefreq>${entry.changefreq}</changefreq>\n` +
        `    <priority>${entry.priority}</priority>\n` +
        `  </url>`
    )
    .join('\n');

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `${urlNodes}\n` +
    `</urlset>\n`
  );
}
