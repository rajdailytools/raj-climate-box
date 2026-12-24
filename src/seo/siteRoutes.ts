import { TOOLS_CATALOG, ToolCategoryId } from '../tools/toolsCatalog';
import { CLIMATE_GUIDES } from '../data/guides';
import { DISPLAY_CATEGORIES } from '../data/displayCategories';

export const SITE_ORIGIN = 'https://www.rajclimatebox.online';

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
    id: 'temperature',
    slug: 'temperature-climate-tools',
    path: '/category/temperature-climate-tools',
    name: 'Temperature & Climate Tools',
    headline: 'Temperature Converters, Thermal Comfort & Historical Climate Trackers',
    seoTitle: 'Temperature & Climate Tools – Converters, Heat Index & Humidity | RajClimateBox',
    seoDescription:
      'Use 13 free temperature and climate tools including Celsius/Fahrenheit converters, temperature difference, heat index, wind chill, dew point, absolute humidity, and NASA/NOAA trackers.',
    intro:
      'Convert Celsius, Fahrenheit, and Kelvin with exact SI factors, evaluate NOAA Heat Index, NWS Wind Chill, Magnus-Tetens Dew Point, and Absolute Humidity, and inspect published global temperature, CO₂, and sea level datasets.',
    highlights: [
      'Exact SI temperature scale conversions and temperature change deltas.',
      'Verified NOAA Heat Index, NWS Wind Chill, and Magnus-Tetens moisture physics.',
      'Published NASA GISTEMP v4, NOAA Mauna Loa CO₂, CSIRO sea level, and WMO normals.',
    ],
    updatedAt: '2026-12-19',
  },
  {
    id: 'carbon',
    slug: 'carbon-footprint-tools',
    path: '/category/carbon-footprint-tools',
    name: 'Carbon Footprint Tools',
    headline: 'Personal, Household, Travel, Electricity & Business CO₂e Estimators',
    seoTitle: 'Carbon Footprint Tools – Household, Car, Flight & Offset Calculators | RajClimateBox',
    seoDescription:
      'Estimate personal, household, car, flight, electricity, daily commute, business, and offset CO₂e emissions with editable custom emission factors and transparent assumptions.',
    intro:
      'Model greenhouse gas footprints across everyday activities—from home electricity and commuting to flights and small businesses. Every calculator lets you enter custom regional emission factors instead of forcing unverified defaults.',
    highlights: [
      'Editable emission factor inputs so you can match official local utility disclosures.',
      'Activity-level breakdowns across electricity, road travel, flights, diet, and operations.',
      'Clear disclosure separating illustrative estimates from certified GHG audits.',
    ],
    updatedAt: '2026-12-19',
  },
  {
    id: 'energy',
    slug: 'energy-sustainability-tools',
    path: '/category/energy-sustainability-tools',
    name: 'Energy & Sustainability Tools',
    headline: 'Electricity Usage, Home Utility Cost, Solar Savings & Efficiency Calculators',
    seoTitle: 'Energy & Sustainability Tools – Solar, LED & Electricity Cost | RajClimateBox',
    seoDescription:
      'Calculate electricity consumption, home energy cost, renewable energy percentage, solar savings, energy efficiency, LED savings, and appliance running costs free online.',
    intro:
      'Quantify household kilowatt-hour consumption, utility costs in any currency, renewable electricity share, thermal/electrical efficiency, rooftop solar savings, and LED lighting upgrades with transparent engineering formulas.',
    highlights: [
      'Flexible tariff and currency inputs suitable for international households and businesses.',
      'Clear kWh, watt-hour, power-factor, and efficiency ratio equations.',
      'Solar irradiance and photovoltaic output modeling with honest loss factors.',
    ],
    updatedAt: '2026-12-19',
  },
  {
    id: 'water',
    slug: 'water-environment-tools',
    path: '/category/water-environment-tools',
    name: 'Water & Environment Tools',
    headline: 'Water Usage, Rainwater Harvesting, Tank Capacity, Waste & Recycling Calculators',
    seoTitle: 'Water & Environment Tools – Rainwater, Tank Volume & Recycling | RajClimateBox',
    seoDescription:
      'Estimate direct and virtual water footprints, household water use, rainwater harvesting yield, tank capacity, waste generation, recycling savings, and tree carbon absorption.',
    intro:
      'Plan practical water conservation, rooftop catchment storage, waste reduction, recycling savings, and urban tree sequestration estimates using clear geometric and mass-balance formulas.',
    highlights: [
      'Exact tank geometry formulas for cylindrical and rectangular reservoirs.',
      'Roof catchment rainwater yield estimates with adjustable runoff coefficients.',
      'Transparent mass-balance waste, recycling, and tree carbon absorption estimators.',
    ],
    updatedAt: '2026-12-19',
  },
  {
    id: 'weather-calculators',
    slug: 'weather-climate-calculators',
    path: '/category/weather-climate-calculators',
    name: 'Climate & Weather Calculators',
    headline: 'Live Weather, 7-Day Forecasts, Wind, Pressure, UV, Solar & Unit Converters',
    seoTitle: 'Climate & Weather Calculators – Live Weather, Wind, Rainfall & UV | RajClimateBox',
    seoDescription:
      'Access live global weather, 7-day forecasts, historical weather archive, rainfall volume & unit converters, wind speed/Beaufort, atmospheric pressure, UV index, and solar ephemeris tools.',
    intro:
      'Combine real-time Open-Meteo atmospheric observations with exact meteorological converters across wind velocity, barometric pressure, rainfall depth/volume, solar irradiance, daylight duration, and historical ERA5 archives.',
    highlights: [
      'Live Open-Meteo observations, 7-day forecasts, and historical ERA5 weather data.',
      'Exact SI/imperial converters for wind, pressure, rainfall, solar radiation, and climate units.',
      'NOAA astronomical sunrise, sunset, solar noon, and annual daylight duration curves.',
    ],
    updatedAt: '2026-12-19',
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
  section: 'core' | 'category' | 'guide' | 'tool' | 'trust';
  title: string;
}

const DEFAULT_LASTMOD = '2026-12-24';

// Single source of truth for EVERY public indexable URL on RajClimateBox (www.rajclimatebox.online).
// Explicitly excludes /saved (noindex), removed /countries & /country/ routes, 404s, drafts,
// search query URLs, private/admin/internal API paths, and duplicate URLs.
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
      title: 'Homepage – Free Climate & Environmental Tools',
    },
    {
      path: '/all-tools',
      loc: `${SITE_ORIGIN}/all-tools`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: 'weekly',
      priority: '0.9',
      section: 'core',
      title: `All ${TOOLS_CATALOG.length} Climate, Weather & Environmental Tools`,
    },
    {
      path: '/climate-insights',
      loc: `${SITE_ORIGIN}/climate-insights`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: 'weekly',
      priority: '0.9',
      section: 'core',
      title: 'Climate Insights & Global Data Observatory',
    },
    {
      path: '/categories',
      loc: `${SITE_ORIGIN}/categories`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: 'weekly',
      priority: '0.9',
      section: 'core',
      title: 'All 15 Weather, Climate & AQI Categories',
    },
    {
      path: '/guides',
      loc: `${SITE_ORIGIN}/guides`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: 'weekly',
      priority: '0.9',
      section: 'core',
      title: `Educational Climate & Weather Guides (${CLIMATE_GUIDES.length})`,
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

    // Public category hub pages (all 15 canonical glowing categories)
    ...DISPLAY_CATEGORIES.map((cat) => ({
      path: cat.path,
      loc: `${SITE_ORIGIN}${cat.path}`,
      lastmod: cat.updatedAt,
      changefreq: 'weekly' as const,
      priority: '0.8',
      section: 'category' as const,
      title: cat.name,
    })),

    // Public educational guides (25 guides)
    ...CLIMATE_GUIDES.map((guide) => ({
      path: guide.path,
      loc: `${SITE_ORIGIN}${guide.path}`,
      lastmod: guide.updatedAt || DEFAULT_LASTMOD,
      changefreq: 'monthly' as const,
      priority: '0.8',
      section: 'guide' as const,
      title: guide.title,
    })),

    // All published interactive tools
    ...TOOLS_CATALOG.map((tool) => ({
      path: tool.path,
      loc: `${SITE_ORIGIN}${tool.path}`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: tool.dataNature === 'Live Meteorological API' ? ('daily' as const) : ('monthly' as const),
      priority: tool.popular ? '0.9' : '0.8',
      section: 'tool' as const,
      title: tool.name,
    })),

    // Trust, founder & legal pages
    {
      path: '/about',
      loc: `${SITE_ORIGIN}/about`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: 'monthly',
      priority: '0.7',
      section: 'trust',
      title: 'About Us',
    },
    {
      path: '/about-founder',
      loc: `${SITE_ORIGIN}/about-founder`,
      lastmod: DEFAULT_LASTMOD,
      changefreq: 'monthly',
      priority: '0.8',
      section: 'trust',
      title: 'About Founder – Raj Singh Sengar',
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
  const blockedPrefixes = ['/admin', '/login', '/api', '/preview', '/draft', '/404', '/saved', '/countries', '/country/'];

  return rawEntries.filter((entry) => {
    if (!entry.loc.startsWith(`${SITE_ORIGIN}/`)) return false;
    if (entry.path.includes('?')) return false;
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
