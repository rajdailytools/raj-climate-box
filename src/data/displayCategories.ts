import { TOOLS_CATALOG, type ToolDefinition } from '../tools/toolsCatalog';

export type DisplayCategorySlug =
  | 'live-weather-tools'
  | 'weather-forecast-tools'
  | 'air-quality-aqi-tools'
  | 'temperature-calculators'
  | 'weather-alert-tools'
  | 'climate-data-tools'
  | 'wind-pressure-tools'
  | 'rainfall-precipitation-tools'
  | 'humidity-dew-point-tools'
  | 'sunrise-sunset-tools'
  | 'solar-uv-index-tools'
  | 'environmental-calculators'
  | 'climate-change-tools'
  | 'maps-location-tools'
  | 'weather-comparison-reports';

export interface DisplayCategory {
  slug: DisplayCategorySlug;
  name: string;
  shortName: string;
  path: string;
  description: string;
  icon: string;
  orbFrom: string;
  orbVia: string;
  orbTo: string;
  glowColor: string;
  pedestalColor: string;
  badgeColor: string;
  toolSlugs: string[];
  updatedAt: string;
}

/**
 * Exact 15 Main Categories for RajClimateBox.online.
 * Every count displayed in the UI is dynamically computed from toolSlugs
 * intersecting real TOOLS_CATALOG entries (zero invented numbers).
 */
export const DISPLAY_CATEGORIES: DisplayCategory[] = [
  {
    slug: 'live-weather-tools',
    name: 'Live Weather Tools',
    shortName: 'Live Weather',
    path: '/category/live-weather-tools',
    description: 'Real-time temperature, feels-like, wind, pressure, UV index, air quality, and global atmospheric status.',
    icon: 'CloudSun',
    orbFrom: '#38BDF8',
    orbVia: '#2563EB',
    orbTo: '#0EA5E9',
    glowColor: 'rgba(0, 229, 255, 0.55)',
    pedestalColor: '#00E5FF',
    badgeColor: '#FACC15',
    toolSlugs: [
      'live-weather',
      'air-quality-index-checker',
      'uv-index-checker',
      'weather-alert-checker',
      '7-day-weather-forecast',
      '15-day-weather-forecast',
    ],
    updatedAt: '2026-12-21',
  },
  {
    slug: 'weather-forecast-tools',
    name: 'Weather Forecast Tools',
    shortName: 'Forecast Tools',
    path: '/category/weather-forecast-tools',
    description: '7-day and 15-day daily outlooks, precipitation chances, UV peaks, wind trends, and historical verification.',
    icon: 'CalendarDays',
    orbFrom: '#A78BFA',
    orbVia: '#7C3AED',
    orbTo: '#4F46E5',
    glowColor: 'rgba(139, 92, 246, 0.55)',
    pedestalColor: '#8B5CF6',
    badgeColor: '#FACC15',
    toolSlugs: [
      '7-day-weather-forecast',
      '15-day-weather-forecast',
      'live-weather',
      'weather-alert-checker',
      'weather-history',
      'uv-index-checker',
    ],
    updatedAt: '2026-12-21',
  },
  {
    slug: 'air-quality-aqi-tools',
    name: 'Air Quality (AQI) Tools',
    shortName: 'Air Quality (AQI)',
    path: '/category/air-quality-aqi-tools',
    description: 'Live US & European AQI, PM2.5, PM10, Ozone, NO₂, SO₂, CO readings, and outdoor air-quality advisories.',
    icon: 'Leaf',
    orbFrom: '#4ADE80',
    orbVia: '#16A34A',
    orbTo: '#0D9488',
    glowColor: 'rgba(34, 197, 94, 0.55)',
    pedestalColor: '#22C55E',
    badgeColor: '#FACC15',
    toolSlugs: [
      'air-quality-index-checker',
      'weather-alert-checker',
      'live-weather',
      'humidity-calculator',
    ],
    updatedAt: '2026-12-21',
  },
  {
    slug: 'temperature-calculators',
    name: 'Temperature Calculators',
    shortName: 'Temperature',
    path: '/category/temperature-calculators',
    description: 'Celsius, Fahrenheit, Kelvin & Rankine converters, temperature difference, heat index, and wind chill.',
    icon: 'Thermometer',
    orbFrom: '#F472B6',
    orbVia: '#A855F7',
    orbTo: '#7C3AED',
    glowColor: 'rgba(232, 121, 249, 0.52)',
    pedestalColor: '#C084FC',
    badgeColor: '#FACC15',
    toolSlugs: [
      'temperature-converter',
      'celsius-to-fahrenheit',
      'fahrenheit-to-celsius',
      'temperature-difference-calculator',
      'heat-index-calculator',
      'wind-chill-calculator',
      'dew-point-calculator',
      'weather-unit-converter',
    ],
    updatedAt: '2026-12-21',
  },
  {
    slug: 'weather-alert-tools',
    name: 'Weather Alert Tools',
    shortName: 'Weather Alerts',
    path: '/category/weather-alert-tools',
    description: 'Threshold screening for extreme heat, freezing lows, thunderstorms, heavy rain, high wind gusts, UV, and poor AQI.',
    icon: 'CloudLightning',
    orbFrom: '#818CF8',
    orbVia: '#6366F1',
    orbTo: '#4338CA',
    glowColor: 'rgba(129, 140, 248, 0.55)',
    pedestalColor: '#818CF8',
    badgeColor: '#FACC15',
    toolSlugs: [
      'weather-alert-checker',
      'heat-index-calculator',
      'wind-chill-calculator',
      'uv-index-checker',
      'air-quality-index-checker',
      'live-weather',
    ],
    updatedAt: '2026-12-21',
  },
  {
    slug: 'climate-data-tools',
    name: 'Climate Data Tools',
    shortName: 'Climate Data',
    path: '/category/climate-data-tools',
    description: 'Analyze NASA temperature anomalies, NOAA CO₂ records, CSIRO sea level data, trends, and ERA5 weather archives.',
    icon: 'BarChart3',
    orbFrom: '#22D3EE',
    orbVia: '#2563EB',
    orbTo: '#4F46E5',
    glowColor: 'rgba(34, 211, 238, 0.52)',
    pedestalColor: '#00E5FF',
    badgeColor: '#FACC15',
    toolSlugs: [
      'climate-data-analyzer',
      'climate-data-visualizer',
      'global-temperature-tracker',
      'weather-history',
      'climate-comparison',
      'weather-unit-converter',
    ],
    updatedAt: '2026-12-21',
  },
  {
    slug: 'wind-pressure-tools',
    name: 'Wind & Pressure Tools',
    shortName: 'Wind & Pressure',
    path: '/category/wind-pressure-tools',
    description: 'Convert wind velocity across Beaufort, knots, mph, m/s & km/h, barometric pressure units, and wind chill.',
    icon: 'Wind',
    orbFrom: '#38BDF8',
    orbVia: '#0284C7',
    orbTo: '#1D4ED8',
    glowColor: 'rgba(56, 189, 248, 0.52)',
    pedestalColor: '#38BDF8',
    badgeColor: '#FACC15',
    toolSlugs: [
      'wind-speed-converter',
      'pressure-converter',
      'wind-chill-calculator',
      'weather-unit-converter',
      'live-weather',
    ],
    updatedAt: '2026-12-21',
  },
  {
    slug: 'rainfall-precipitation-tools',
    name: 'Rainfall & Precipitation Tools',
    shortName: 'Rainfall & Water',
    path: '/category/rainfall-precipitation-tools',
    description: 'Rainfall runoff volume, mm/inch precipitation converters, rooftop rainwater harvesting, and cistern tank sizing.',
    icon: 'CloudRain',
    orbFrom: '#60A5FA',
    orbVia: '#2563EB',
    orbTo: '#06B6D4',
    glowColor: 'rgba(96, 165, 250, 0.52)',
    pedestalColor: '#38BDF8',
    badgeColor: '#FACC15',
    toolSlugs: [
      'rainfall-calculator',
      'rainfall-unit-converter',
      'rainwater-harvesting-calculator',
      'water-tank-capacity-calculator',
      'household-water-usage-calculator',
      'water-footprint-calculator',
    ],
    updatedAt: '2026-12-21',
  },
  {
    slug: 'humidity-dew-point-tools',
    name: 'Humidity & Dew Point Tools',
    shortName: 'Humidity & Dew',
    path: '/category/humidity-dew-point-tools',
    description: 'Relative humidity, absolute humidity (g/m³), vapor pressure deficit, dew point spread, and mugginess comfort.',
    icon: 'Droplets',
    orbFrom: '#2DD4BF',
    orbVia: '#0D9488',
    orbTo: '#0369A1',
    glowColor: 'rgba(45, 212, 191, 0.52)',
    pedestalColor: '#2DD4BF',
    badgeColor: '#FACC15',
    toolSlugs: [
      'humidity-calculator',
      'absolute-humidity-calculator',
      'dew-point-calculator',
      'heat-index-calculator',
    ],
    updatedAt: '2026-12-21',
  },
  {
    slug: 'sunrise-sunset-tools',
    name: 'Sunrise & Sunset Tools',
    shortName: 'Sunrise & Sunset',
    path: '/category/sunrise-sunset-tools',
    description: 'NOAA solar ephemeris calculator for sunrise, sunset, solar noon, twilight windows, and annual daylight curves.',
    icon: 'Sunrise',
    orbFrom: '#FBBF24',
    orbVia: '#F97316',
    orbTo: '#DB2777',
    glowColor: 'rgba(251, 191, 36, 0.55)',
    pedestalColor: '#FACC15',
    badgeColor: '#38BDF8',
    toolSlugs: [
      'sunrise-sunset-calculator',
      'daylight-hours-calculator',
      'solar-radiation-calculator',
      'uv-index-checker',
    ],
    updatedAt: '2026-12-21',
  },
  {
    slug: 'solar-uv-index-tools',
    name: 'Solar & UV Index Tools',
    shortName: 'Solar & UV',
    path: '/category/solar-uv-index-tools',
    description: 'Live hourly UV index, WHO sun safety tiers, solar irradiance (W/m²), rooftop solar savings, and renewable share.',
    icon: 'Sun',
    orbFrom: '#FACC15',
    orbVia: '#F59E0B',
    orbTo: '#EA580C',
    glowColor: 'rgba(250, 204, 21, 0.55)',
    pedestalColor: '#FACC15',
    badgeColor: '#00E5FF',
    toolSlugs: [
      'uv-index-checker',
      'solar-radiation-calculator',
      'solar-energy-savings-calculator',
      'renewable-energy-percentage-calculator',
      'daylight-hours-calculator',
      'sunrise-sunset-calculator',
    ],
    updatedAt: '2026-12-21',
  },
  {
    slug: 'environmental-calculators',
    name: 'Environmental Calculators',
    shortName: 'Eco Calculators',
    path: '/category/environmental-calculators',
    description: 'Carbon footprint, household & appliance energy, LED savings, waste generation, recycling, and water footprint tools.',
    icon: 'Recycle',
    orbFrom: '#34D399',
    orbVia: '#10B981',
    orbTo: '#0284C7',
    glowColor: 'rgba(52, 211, 153, 0.55)',
    pedestalColor: '#22C55E',
    badgeColor: '#FACC15',
    toolSlugs: [
      'carbon-footprint-calculator',
      'household-carbon-footprint-calculator',
      'car-carbon-emissions-calculator',
      'flight-carbon-emissions-estimator',
      'electricity-carbon-footprint-calculator',
      'daily-travel-emissions-calculator',
      'business-carbon-footprint-estimator',
      'tree-carbon-offset-calculator',
      'tree-carbon-absorption-estimator',
      'energy-calculator',
      'electricity-usage-calculator',
      'home-energy-cost-calculator',
      'energy-efficiency-calculator',
      'led-energy-savings-calculator',
      'appliance-electricity-cost-calculator',
      'water-footprint-calculator',
      'household-water-usage-calculator',
      'waste-generation-calculator',
      'recycling-savings-estimator',
    ],
    updatedAt: '2026-12-21',
  },
  {
    slug: 'climate-change-tools',
    name: 'Climate Change Tools',
    shortName: 'Climate Change',
    path: '/category/climate-change-tools',
    description: 'Global warming anomalies, CO₂ radiative forcing, sea level rise IPCC projections, and tree sequestration models.',
    icon: 'Globe2',
    orbFrom: '#38BDF8',
    orbVia: '#10B981',
    orbTo: '#6366F1',
    glowColor: 'rgba(16, 185, 129, 0.52)',
    pedestalColor: '#22C55E',
    badgeColor: '#FACC15',
    toolSlugs: [
      'global-temperature-tracker',
      'climate-change-explorer',
      'sea-level-rise-explorer',
      'climate-data-analyzer',
      'climate-data-visualizer',
      'carbon-footprint-calculator',
      'tree-carbon-offset-calculator',
      'tree-carbon-absorption-estimator',
    ],
    updatedAt: '2026-12-21',
  },
  {
    slug: 'maps-location-tools',
    name: 'Maps & Location Tools',
    shortName: 'Maps & Location',
    path: '/category/maps-location-tools',
    description: 'Location-based weather lookups, city sunrise/daylight positions, historical site records, and UV tracking worldwide.',
    icon: 'MapPin',
    orbFrom: '#60A5FA',
    orbVia: '#8B5CF6',
    orbTo: '#EC4899',
    glowColor: 'rgba(139, 92, 246, 0.52)',
    pedestalColor: '#00E5FF',
    badgeColor: '#FACC15',
    toolSlugs: [
      'live-weather',
      'climate-comparison',
      'sunrise-sunset-calculator',
      'daylight-hours-calculator',
      'weather-history',
      'air-quality-index-checker',
    ],
    updatedAt: '2026-12-21',
  },
  {
    slug: 'weather-comparison-reports',
    name: 'Weather Comparison & Reports',
    shortName: 'Compare & Reports',
    path: '/category/weather-comparison-reports',
    description: 'Compare 30-year city climate normals, trend reports, extended forecasts, historical datasets, and unit conversions.',
    icon: 'ArrowLeftRight',
    orbFrom: '#A78BFA',
    orbVia: '#2563EB',
    orbTo: '#06B6D4',
    glowColor: 'rgba(99, 102, 241, 0.55)',
    pedestalColor: '#8B5CF6',
    badgeColor: '#FACC15',
    toolSlugs: [
      'climate-comparison',
      'climate-data-analyzer',
      'climate-data-visualizer',
      'weather-history',
      '15-day-weather-forecast',
      '7-day-weather-forecast',
      'weather-unit-converter',
    ],
    updatedAt: '2026-12-21',
  },
];

export function getDisplayCategoryBySlug(slug: string): DisplayCategory | undefined {
  return DISPLAY_CATEGORIES.find((c) => c.slug === slug);
}

export function getToolsForDisplayCategory(slug: string): ToolDefinition[] {
  const cat = getDisplayCategoryBySlug(slug);
  if (!cat) return [];
  const toolMap = new Map(TOOLS_CATALOG.map((t) => [t.slug, t]));
  return cat.toolSlugs
    .map((s) => toolMap.get(s))
    .filter((t): t is ToolDefinition => Boolean(t));
}

export function getDisplayCategoryCount(slug: string): number {
  return getToolsForDisplayCategory(slug).length;
}

/** Map any tool to its primary display category slug for badges & breadcrumbs */
export function getPrimaryDisplayCategoryForTool(toolSlug: string): DisplayCategory {
  const match = DISPLAY_CATEGORIES.find((c) => c.toolSlugs.includes(toolSlug));
  return match || DISPLAY_CATEGORIES[0];
}
