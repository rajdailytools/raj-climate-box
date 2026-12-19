export type CountrySlug =
  | 'india'
  | 'usa'
  | 'uk'
  | 'canada'
  | 'australia'
  | 'germany'
  | 'france'
  | 'uae'
  | 'singapore'
  | 'japan';

export interface CountryProfile {
  slug: CountrySlug;
  name: string;
  shortName: string;
  flag: string;
  path: string;
  regionLabel: string;
  unitSystem: 'Metric (SI)' | 'Imperial (US)' | 'Mixed (Metric & Imperial)';
  temperatureUnit: '°C (Celsius)' | '°F (Fahrenheit)';
  distanceUnit: 'km' | 'miles';
  volumeUnit: 'Liters / m³' | 'US Gallons / L' | 'Liters (UK/Metric)';
  currencySymbol: string;
  currencyCode: string;
  terminologyNote: string;
  overview: string;
  seoTitle: string;
  seoDescription: string;
  recommendedToolSlugs: string[];
  keywords: string[];
}

export const COUNTRIES_CATALOG: CountryProfile[] = [
  {
    slug: 'india',
    name: 'India',
    shortName: 'India',
    flag: '🇮🇳',
    path: '/country/india',
    regionLabel: 'South Asia',
    unitSystem: 'Metric (SI)',
    temperatureUnit: '°C (Celsius)',
    distanceUnit: 'km',
    volumeUnit: 'Liters / m³',
    currencySymbol: '₹',
    currencyCode: 'INR',
    terminologyNote: 'Common terms: Monsoon rainfall (mm), rooftop rainwater harvesting, heat index, AC kWh usage.',
    overview:
      'Explore metric climate, monsoon rainfall, heat index, solar energy, and household carbon calculators tailored to unit conventions commonly used across India. Enter your own utility tariff and regional grid emission factor for customized estimates.',
    seoTitle: 'India Climate & Environmental Tools (Metric / °C) | RajClimateBox',
    seoDescription:
      'Free climate, heat index, monsoon rainwater harvesting, solar energy, and carbon footprint calculators for India using Celsius, kilometers, liters, and kWh.',
    recommendedToolSlugs: [
      'heat-index-calculator',
      'rainwater-harvesting-calculator',
      'rainfall-calculator',
      'solar-energy-savings-calculator',
      'electricity-usage-calculator',
      'home-energy-cost-calculator',
      'carbon-footprint-calculator',
      'water-tank-capacity-calculator',
      'celsius-to-fahrenheit',
      'dew-point-calculator',
      'live-weather',
      'uv-index-checker',
    ],
    keywords: ['india', 'monsoon', 'inr', 'celsius', 'rainwater harvesting', 'solar'],
  },
  {
    slug: 'usa',
    name: 'United States',
    shortName: 'USA',
    flag: '🇺🇸',
    path: '/country/usa',
    regionLabel: 'North America',
    unitSystem: 'Imperial (US)',
    temperatureUnit: '°F (Fahrenheit)',
    distanceUnit: 'miles',
    volumeUnit: 'US Gallons / L',
    currencySymbol: '$',
    currencyCode: 'USD',
    terminologyNote: 'Common terms: Fahrenheit (°F), wind chill, heat index, miles/MPG, inches of rain, US gallons.',
    overview:
      'Access Fahrenheit-friendly temperature converters, wind chill, heat index, appliance energy cost, vehicle emissions, and water calculators for users in the United States. All carbon calculators let you enter custom utility or regional emission factors.',
    seoTitle: 'USA Climate & Environmental Tools (°F / Imperial) | RajClimateBox',
    seoDescription:
      'Free Fahrenheit temperature converters, wind chill, heat index, car emissions, home energy cost, and water footprint calculators for US users.',
    recommendedToolSlugs: [
      'fahrenheit-to-celsius',
      'celsius-to-fahrenheit',
      'heat-index-calculator',
      'wind-chill-calculator',
      'car-carbon-emissions-calculator',
      'flight-carbon-emissions-estimator',
      'home-energy-cost-calculator',
      'solar-energy-savings-calculator',
      'rainfall-unit-converter',
      'water-footprint-calculator',
      'household-carbon-footprint-calculator',
      'live-weather',
    ],
    keywords: ['usa', 'united states', 'fahrenheit', 'miles', 'gallons', 'usd', 'imperial'],
  },
  {
    slug: 'uk',
    name: 'United Kingdom',
    shortName: 'UK',
    flag: '🇬🇧',
    path: '/country/uk',
    regionLabel: 'Europe',
    unitSystem: 'Mixed (Metric & Imperial)',
    temperatureUnit: '°C (Celsius)',
    distanceUnit: 'miles',
    volumeUnit: 'Liters (UK/Metric)',
    currencySymbol: '£',
    currencyCode: 'GBP',
    terminologyNote: 'Common terms: Celsius (°C), rainfall (mm), wind speed (mph/knots), kWh energy efficiency, recycling.',
    overview:
      'Use Celsius weather calculators, wind speed converters, home energy efficiency, LED savings, and carbon footprint estimators suited to everyday UK terminology. Supply your own electricity rate and custom emissions factor for tailored planning.',
    seoTitle: 'UK Climate & Environmental Tools (°C / GBP) | RajClimateBox',
    seoDescription:
      'Free climate, wind speed, LED energy savings, heating energy efficiency, recycling, and carbon calculators formatted for United Kingdom users.',
    recommendedToolSlugs: [
      'celsius-to-fahrenheit',
      'wind-speed-converter',
      'rainfall-calculator',
      'energy-efficiency-calculator',
      'led-energy-savings-calculator',
      'home-energy-cost-calculator',
      'recycling-savings-estimator',
      'waste-generation-calculator',
      'flight-carbon-emissions-estimator',
      'carbon-footprint-calculator',
      'climate-comparison',
      '7-day-weather-forecast',
    ],
    keywords: ['uk', 'united kingdom', 'britain', 'gbp', 'celsius', 'mph', 'recycling'],
  },
  {
    slug: 'canada',
    name: 'Canada',
    shortName: 'Canada',
    flag: '🇨🇦',
    path: '/country/canada',
    regionLabel: 'North America',
    unitSystem: 'Metric (SI)',
    temperatureUnit: '°C (Celsius)',
    distanceUnit: 'km',
    volumeUnit: 'Liters / m³',
    currencySymbol: '$',
    currencyCode: 'CAD',
    terminologyNote: 'Common terms: Wind chill index, Celsius (°C), km/h winds, heating kWh, temperature swings.',
    overview:
      'Discover metric climate and cold-weather tools including wind chill, temperature difference, household energy consumption, daily travel emissions, and renewable energy share calculators suited for Canadian users.',
    seoTitle: 'Canada Climate & Environmental Tools (°C / Metric) | RajClimateBox',
    seoDescription:
      'Free wind chill, temperature difference, Celsius conversion, home energy, and carbon footprint calculators designed for Canada.',
    recommendedToolSlugs: [
      'wind-chill-calculator',
      'temperature-difference-calculator',
      'celsius-to-fahrenheit',
      'fahrenheit-to-celsius',
      'energy-calculator',
      'home-energy-cost-calculator',
      'renewable-energy-percentage-calculator',
      'daily-travel-emissions-calculator',
      'household-carbon-footprint-calculator',
      'tree-carbon-absorption-estimator',
      'daylight-hours-calculator',
      'weather-history',
    ],
    keywords: ['canada', 'wind chill', 'cad', 'celsius', 'winter', 'metric'],
  },
  {
    slug: 'australia',
    name: 'Australia',
    shortName: 'Australia',
    flag: '🇦🇺',
    path: '/country/australia',
    regionLabel: 'Oceania',
    unitSystem: 'Metric (SI)',
    temperatureUnit: '°C (Celsius)',
    distanceUnit: 'km',
    volumeUnit: 'Liters / m³',
    currencySymbol: '$',
    currencyCode: 'AUD',
    terminologyNote: 'Common terms: UV index, rainwater tank capacity (L), rooftop solar savings, heat stress, mm rainfall.',
    overview:
      'Explore metric UV radiation, rooftop solar energy savings, rainwater tank capacity, water harvesting, and heat index tools tailored to terminology widely used in Australia.',
    seoTitle: 'Australia Climate & Environmental Tools (Solar / Water) | RajClimateBox',
    seoDescription:
      'Free UV index, rainwater tank capacity, rainwater harvesting, solar savings, and heat index calculators using metric units for Australia.',
    recommendedToolSlugs: [
      'uv-index-checker',
      'solar-energy-savings-calculator',
      'solar-radiation-calculator',
      'rainwater-harvesting-calculator',
      'water-tank-capacity-calculator',
      'heat-index-calculator',
      'household-water-usage-calculator',
      'electricity-carbon-footprint-calculator',
      'wind-speed-converter',
      'rainfall-unit-converter',
      'sea-level-rise-explorer',
      'live-weather',
    ],
    keywords: ['australia', 'aud', 'uv index', 'rainwater tank', 'solar', 'celsius'],
  },
  {
    slug: 'germany',
    name: 'Germany',
    shortName: 'Germany',
    flag: '🇩🇪',
    path: '/country/germany',
    regionLabel: 'Europe',
    unitSystem: 'Metric (SI)',
    temperatureUnit: '°C (Celsius)',
    distanceUnit: 'km',
    volumeUnit: 'Liters / m³',
    currencySymbol: '€',
    currencyCode: 'EUR',
    terminologyNote: 'Common terms: Celsius (°C), kWh efficiency, renewable energy share (%), waste & recycling metrics.',
    overview:
      'Use precision metric energy efficiency, renewable energy percentage, solar savings, appliance cost, and waste/recycling estimators suited to household and business sustainability planning in Germany.',
    seoTitle: 'Germany Climate & Environmental Tools (Metric / EUR) | RajClimateBox',
    seoDescription:
      'Free energy efficiency, renewable share, solar savings, LED savings, and carbon footprint calculators using metric units for Germany.',
    recommendedToolSlugs: [
      'renewable-energy-percentage-calculator',
      'energy-efficiency-calculator',
      'solar-energy-savings-calculator',
      'appliance-electricity-cost-calculator',
      'led-energy-savings-calculator',
      'recycling-savings-estimator',
      'waste-generation-calculator',
      'business-carbon-footprint-estimator',
      'electricity-carbon-footprint-calculator',
      'daily-travel-emissions-calculator',
      'celsius-to-fahrenheit',
      'climate-data-visualizer',
    ],
    keywords: ['germany', 'deutschland', 'eur', 'renewable energy', 'efficiency', 'metric'],
  },
  {
    slug: 'france',
    name: 'France',
    shortName: 'France',
    flag: '🇫🇷',
    path: '/country/france',
    regionLabel: 'Europe',
    unitSystem: 'Metric (SI)',
    temperatureUnit: '°C (Celsius)',
    distanceUnit: 'km',
    volumeUnit: 'Liters / m³',
    currencySymbol: '€',
    currencyCode: 'EUR',
    terminologyNote: 'Common terms: Celsius (°C), kg CO₂e/kWh, daily travel emissions, household water use, waste sorting.',
    overview:
      'Calculate energy consumption, electricity emissions with customizable grid factors, daily commute emissions, recycling savings, and dew point comfort using standard SI metric units.',
    seoTitle: 'France Climate & Environmental Tools (Metric / EUR) | RajClimateBox',
    seoDescription:
      'Free metric carbon footprint, travel emissions, water usage, recycling, and weather comfort calculators for France.',
    recommendedToolSlugs: [
      'electricity-carbon-footprint-calculator',
      'daily-travel-emissions-calculator',
      'flight-carbon-emissions-estimator',
      'renewable-energy-percentage-calculator',
      'household-water-usage-calculator',
      'recycling-savings-estimator',
      'energy-calculator',
      'tree-carbon-offset-calculator',
      'dew-point-calculator',
      'humidity-calculator',
      'celsius-to-fahrenheit',
      'climate-comparison',
    ],
    keywords: ['france', 'eur', 'metric', 'carbon', 'commute', 'celsius'],
  },
  {
    slug: 'uae',
    name: 'UAE',
    shortName: 'UAE',
    flag: '🇦🇪',
    path: '/country/uae',
    regionLabel: 'Middle East',
    unitSystem: 'Metric (SI)',
    temperatureUnit: '°C (Celsius)',
    distanceUnit: 'km',
    volumeUnit: 'Liters / m³',
    currencySymbol: 'AED',
    currencyCode: 'AED',
    terminologyNote: 'Common terms: Heat index, dew point, solar irradiance (W/m²), cooling AC kWh, water conservation.',
    overview:
      'Analyze extreme heat comfort, absolute and relative humidity, AC electricity consumption, solar radiation irradiance, and household water usage using standard metric units.',
    seoTitle: 'UAE Climate & Environmental Tools (Heat / Solar / AC) | RajClimateBox',
    seoDescription:
      'Free heat index, dew point, absolute humidity, AC electricity cost, solar radiation, and water usage calculators for UAE users.',
    recommendedToolSlugs: [
      'heat-index-calculator',
      'dew-point-calculator',
      'absolute-humidity-calculator',
      'humidity-calculator',
      'appliance-electricity-cost-calculator',
      'electricity-usage-calculator',
      'solar-radiation-calculator',
      'solar-energy-savings-calculator',
      'water-footprint-calculator',
      'household-water-usage-calculator',
      'uv-index-checker',
      'live-weather',
    ],
    keywords: ['uae', 'dubai', 'abu dhabi', 'aed', 'heat index', 'solar', 'cooling'],
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    shortName: 'Singapore',
    flag: '🇸🇬',
    path: '/country/singapore',
    regionLabel: 'Southeast Asia',
    unitSystem: 'Metric (SI)',
    temperatureUnit: '°C (Celsius)',
    distanceUnit: 'km',
    volumeUnit: 'Liters / m³',
    currencySymbol: 'S$',
    currencyCode: 'SGD',
    terminologyNote: 'Common terms: Relative/absolute humidity, dew point, rainfall (mm), LED energy savings, cooling load.',
    overview:
      'Explore tropical humidity, dew point comfort, rainfall volume, household electricity usage, LED lighting savings, and business carbon estimators formatted in SI metric units.',
    seoTitle: 'Singapore Climate & Environmental Tools (Humidity / Energy) | RajClimateBox',
    seoDescription:
      'Free tropical humidity, heat index, dew point, rainfall, LED savings, and carbon footprint calculators using metric units for Singapore.',
    recommendedToolSlugs: [
      'humidity-calculator',
      'absolute-humidity-calculator',
      'dew-point-calculator',
      'heat-index-calculator',
      'rainfall-calculator',
      'led-energy-savings-calculator',
      'appliance-electricity-cost-calculator',
      'business-carbon-footprint-estimator',
      'waste-generation-calculator',
      'water-footprint-calculator',
      'sunrise-sunset-calculator',
      'live-weather',
    ],
    keywords: ['singapore', 'sgd', 'tropical', 'humidity', 'rainfall', 'led savings'],
  },
  {
    slug: 'japan',
    name: 'Japan',
    shortName: 'Japan',
    flag: '🇯🇵',
    path: '/country/japan',
    regionLabel: 'East Asia',
    unitSystem: 'Metric (SI)',
    temperatureUnit: '°C (Celsius)',
    distanceUnit: 'km',
    volumeUnit: 'Liters / m³',
    currencySymbol: '¥',
    currencyCode: 'JPY',
    terminologyNote: 'Common terms: Celsius (°C), mm rainfall, humidity, energy efficiency, waste & recycling reduction.',
    overview:
      'Use metric temperature, rainfall conversion, typhoon wind speed conversion, household electricity usage, energy efficiency, and recycling estimators suited for Japan.',
    seoTitle: 'Japan Climate & Environmental Tools (Metric / JPY) | RajClimateBox',
    seoDescription:
      'Free Celsius, wind speed, rainfall converter, home electricity usage, energy efficiency, and recycling calculators for Japan.',
    recommendedToolSlugs: [
      'wind-speed-converter',
      'rainfall-unit-converter',
      'rainfall-calculator',
      'electricity-usage-calculator',
      'energy-efficiency-calculator',
      'led-energy-savings-calculator',
      'recycling-savings-estimator',
      'waste-generation-calculator',
      'solar-energy-savings-calculator',
      'humidity-calculator',
      'temperature-difference-calculator',
      '7-day-weather-forecast',
    ],
    keywords: ['japan', 'jpy', 'metric', 'wind speed', 'rainfall', 'efficiency'],
  },
];

export const COUNTRY_STORAGE_KEY = 'rajclimatebox-country';

export function getCountryBySlug(slug: string): CountryProfile | undefined {
  return COUNTRIES_CATALOG.find((c) => c.slug === slug);
}

export function getSavedCountrySlug(): CountrySlug | null {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(COUNTRY_STORAGE_KEY);
    if (!val) return null;
    return COUNTRIES_CATALOG.some((c) => c.slug === val) ? (val as CountrySlug) : null;
  } catch {
    return null;
  }
}

export function saveCountrySlug(slug: CountrySlug | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (slug) {
      window.localStorage.setItem(COUNTRY_STORAGE_KEY, slug);
    } else {
      window.localStorage.removeItem(COUNTRY_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors in private browsing
  }
}
