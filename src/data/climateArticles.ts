import { SITE_MEDIA } from '../assets/media';

export interface ClimateArticleSection {
  heading: string;
  subheading?: string;
  paragraphs: string[];
}

export interface ClimateArticle {
  slug: string;
  path: string;
  title: string;
  category: string;
  topicTag: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  status: 'published' | 'draft';
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  image: {
    src: string;
    alt: string;
  };
  sections: ClimateArticleSection[];
  relatedToolSlugs: string[];
  dataSources: string;
}

export const CLIMATE_ARTICLES: ClimateArticle[] = [
  {
    slug: 'ocean-heat-transport-and-weather',
    path: '/guides/ocean-heat-transport-and-weather',
    title: 'How Ocean Heat Transport Shapes Regional Weather Patterns',
    category: 'Ocean & Atmosphere',
    topicTag: 'Weather Guides',
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-10',
    readTime: '5 min read',
    status: 'published',
    excerpt:
      'Surface ocean currents redistribute vast amounts of solar heat from tropical basins toward higher latitudes, moderating coastal winters and fueling monsoon systems.',
    seoTitle: 'How Ocean Heat Transport Shapes Regional Weather | RajClimateBox',
    seoDescription:
      'Learn how ocean heat capacity, thermohaline circulation, and surface currents regulate coastal climates, monsoons, and regional weather extremes.',
    image: SITE_MEDIA.articleOcean,
    sections: [
      {
        heading: 'Why Seawater Dominates Earth’s Thermal Budget',
        paragraphs: [
          'Liquid water holds roughly four times more thermal energy per kilogram than dry air, and the top three meters of the global ocean store as much heat as the entire overlying atmosphere. Because of this high specific heat capacity, oceans warm and cool far more slowly than continents.',
          'Coastal cities sitting downwind of warm currents experience milder winters and narrower annual temperature swings than inland cities at the exact same latitude. Comparing London (51.5° N) with inland continental stations highlights how strongly maritime heat transport buffers winter cold.',
        ],
      },
      {
        heading: 'Boundary Currents, Monsoons, and Moisture Flux',
        subheading: 'From Tropical Evaporation to Continental Rainfall',
        paragraphs: [
          'Warm western boundary currents such as the Gulf Stream and Kuroshio transfer heat poleward while supplying huge quantities of water vapor to passing mid-latitude storms. In the Indian Ocean, seasonal shifts in sea surface temperature gradients drive the South Asian monsoon circulation.',
          'When ocean basins absorb over 90% of excess energy trapped by rising greenhouse gases, elevated sea surface temperatures increase saturation vapor pressure according to the Clausius-Clapeyron relation—roughly 7% more atmospheric moisture capacity per 1 °C of warming.',
        ],
      },
      {
        heading: 'Exploring Ocean and Regional Climate Data',
        paragraphs: [
          'You can inspect regional coastal vs. continental climate profiles directly in our Climate Comparison Tool, or track real-time coastal wind vectors and temperatures across 18 stations on the RajClimateBox Global Weather Map.',
        ],
      },
    ],
    relatedToolSlugs: ['climate-comparison', 'live-weather', 'global-temperature-tracker'],
    dataSources: 'NOAA Physical Sciences Laboratory, WMO 1991–2020 Climate Normals, IPCC AR6 WG1 Ocean Heat Content assessments.',
  },
  {
    slug: 'solar-irradiance-and-grid-carbon-intensity',
    path: '/guides/solar-irradiance-and-grid-carbon-intensity',
    title: 'Understanding Peak Solar Irradiance and Grid Carbon Intensity',
    category: 'Renewable Energy',
    topicTag: 'Renewable Energy',
    publishedAt: '2026-11-22',
    updatedAt: '2026-12-10',
    readTime: '4 min read',
    status: 'published',
    excerpt:
      'Why identical rooftop solar arrays generate very different annual kilowatt-hours across latitudes, cloud regimes, and regional electricity grids.',
    seoTitle: 'Peak Solar Irradiance & Grid Carbon Intensity Guide | RajClimateBox',
    seoDescription:
      'Understand the difference between solar irradiance (W/m²) and daily insolation (kWh/m²), and how regional electricity grid carbon intensity shapes household emissions.',
    image: SITE_MEDIA.articleRenewable,
    sections: [
      {
        heading: 'Irradiance vs. Daily Insolation',
        paragraphs: [
          'Solar irradiance measures instantaneous power reaching a square meter of surface in watts per square meter (W/m²). At the top of Earth’s atmosphere, total solar irradiance averages 1,361 W/m², while clear-sky midday sunlight at sea level typically reaches 850 to 1,050 W/m² depending on solar elevation angle and atmospheric air mass.',
          'Daily insolation integrates that power across daylight hours into kilowatt-hours per square meter per day (kWh/m²/day) or megajoules per square meter (MJ/m²). Latitude, seasonal declination, and cloud cover determine how many peak sun hours a solar photovoltaic array can capture.',
        ],
      },
      {
        heading: 'Why Grid Carbon Intensity Matters for Emissions',
        subheading: 'Matching Clean Generation to Household Demand',
        paragraphs: [
          'Every kilowatt-hour saved or displaced by rooftop solar avoids emissions proportional to the local electricity grid’s carbon intensity (kg CO₂e/kWh). Grids relying heavily on coal emit roughly 0.65–0.80 kg CO₂e per kWh, whereas hydro-, nuclear-, and wind-heavy grids can fall below 0.10–0.25 kg CO₂e/kWh.',
          'Combining our Solar Radiation Calculator with the Household Energy Calculator and Carbon Footprint Calculator helps clarify both how much solar energy a site can plausibly harvest and what share of emissions comes from electricity versus transport and diet.',
        ],
      },
    ],
    relatedToolSlugs: ['solar-radiation-calculator', 'energy-calculator', 'carbon-footprint-calculator'],
    dataSources: 'Duffie & Beckman Solar Engineering references, Kasten-Czeplak cloud attenuation model, IEA regional grid emission factors.',
  },
  {
    slug: 'thermal-expansion-vs-land-ice-sea-level',
    path: '/guides/thermal-expansion-vs-land-ice-sea-level',
    title: 'Thermal Expansion vs. Land Ice Melt in Modern Sea Level Rise',
    category: 'Climate Change',
    topicTag: 'Climate Change',
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-12',
    readTime: '6 min read',
    status: 'published',
    excerpt:
      'Satellite altimetry since 1993 shows global mean sea level rising faster each decade as ocean thermal expansion and land glacier mass loss compound.',
    seoTitle: 'Thermal Expansion vs. Land Ice Melt in Sea Level Rise | RajClimateBox',
    seoDescription:
      'Explore how seawater thermal expansion, mountain glaciers, and polar ice sheets drive observed global sea level rise and IPCC AR6 coastal projections.',
    image: SITE_MEDIA.articleGlacier,
    sections: [
      {
        heading: 'The Two Primary Physical Drivers of Global Mean Sea Level',
        paragraphs: [
          'Global mean sea level has risen by approximately 254 millimeters (25.4 cm) since 1900, and satellite altimeters operated by NASA and European partners show the pace has accelerated from roughly 1.2 mm/year in the early 20th century to over 4.5 mm/year in recent years.',
          'First, as ocean water absorbs excess heat, it expands in volume (thermosteric sea level rise). Second, melting land-based ice—mountain glaciers alongside the Greenland and Antarctic ice sheets—adds new mass to the oceans. By contrast, melting floating sea ice does not directly raise sea levels because it already displaces its mass of seawater.',
        ],
      },
      {
        heading: 'Why Local Coastal Rise Differs from the Global Mean',
        subheading: 'Subsidence, Ocean Dynamics, and IPCC Pathways',
        paragraphs: [
          'Global averages hide strong regional differences. River deltas experiencing groundwater extraction or sediment compaction can experience relative local sea level rise two to four times faster than the global mean, while regions rebounding upward after past ice ages can see local levels fall.',
          'Use the RajClimateBox Sea Level Rise Explorer to inspect both the historical 1900–2024 tide-gauge/satellite record and IPCC AR6 median projections across SSP1-1.9, SSP2-4.5, and SSP5-8.5 emissions pathways.',
        ],
      },
    ],
    relatedToolSlugs: ['sea-level-rise-explorer', 'climate-change-explorer', 'climate-data-visualizer'],
    dataSources: 'CSIRO Tide Gauge Reconstruction, NASA Satellite Altimetry (TOPEX/Jason/Sentinel-6), IPCC AR6 WG1 Chapter 9.',
  },
  {
    slug: 'understanding-heat-index-dew-point-and-humidity',
    path: '/guides/understanding-heat-index-dew-point-and-humidity',
    title: 'Understanding Heat Index, Dew Point, and Atmospheric Humidity',
    category: 'Temperature Guides',
    topicTag: 'Temperature Guides',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-12',
    readTime: '5 min read',
    status: 'published',
    excerpt:
      'Why 34 °C feels comfortable in a dry desert yet dangerous in a humid coastal city, and how meteorologists use dew point and Rothfusz heat index equations.',
    seoTitle: 'Heat Index, Dew Point & Humidity Explained | RajClimateBox',
    seoDescription:
      'Learn how dew point, relative humidity, vapor pressure deficit, and NOAA Heat Index work together to measure human thermal comfort and heat stress.',
    image: SITE_MEDIA.heroNature,
    sections: [
      {
        heading: 'Why Relative Humidity Alone Misleads on Comfort',
        paragraphs: [
          'Relative humidity expresses how close air is to water vapor saturation at its current temperature—not the total amount of moisture present. Cool morning air at 12 °C and 90% relative humidity actually holds far less water vapor than warm afternoon air at 34 °C and 55% relative humidity.',
          'Dew point temperature solves this ambiguity by measuring the exact temperature to which air must cool to reach 100% saturation. Dew points below 15 °C feel crisp and pleasant, whereas dew points above 21 °C feel noticeably muggy because sweat evaporates much more slowly from human skin.',
        ],
      },
      {
        heading: 'How the NOAA Heat Index Quantifies Heat Stress',
        subheading: 'Shaded Apparent Temperature vs. Direct Sunlight',
        paragraphs: [
          'The U.S. National Weather Service Heat Index combines shaded air temperature and relative humidity via the Rothfusz polynomial regression to estimate perceived heat load. Once the Heat Index crosses 32 °C (90 °F), heat exhaustion becomes possible during prolonged activity; above 40 °C (103 °F), heat stroke risk escalates rapidly.',
          'Remember that standard Heat Index calculations assume shaded air and light breeze—standing in direct midday sun can increase perceived heat load significantly further. Test real scenarios anytime using our Heat Index, Dew Point, and Humidity calculators.',
        ],
      },
    ],
    relatedToolSlugs: ['heat-index-calculator', 'dew-point-calculator', 'humidity-calculator'],
    dataSources: 'NOAA National Weather Service (Rothfusz 1990), Alduchov & Eskridge (1996) Magnus-Tetens saturation equations.',
  },
  {
    slug: 'global-warming-temperature-anomalies-explained',
    path: '/guides/global-warming-temperature-anomalies-explained',
    title: 'How NASA and NOAA Measure Global Temperature Anomalies',
    category: 'Global Warming',
    topicTag: 'Global Warming',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-14',
    readTime: '5 min read',
    status: 'published',
    excerpt:
      'Why climate agencies track temperature anomalies relative to a multi-decade baseline rather than raw absolute global surface temperatures.',
    seoTitle: 'How NASA & NOAA Measure Global Temperature Anomalies | RajClimateBox',
    seoDescription:
      'Discover why climate scientists use surface temperature anomalies, how 1951–1980 and pre-industrial baselines work, and what the 1880–2024 record shows.',
    image: SITE_MEDIA.heroDataViz,
    sections: [
      {
        heading: 'Why Anomalies Beat Raw Absolute Temperatures',
        paragraphs: [
          'Two weather stations separated by only 30 kilometers—one in a coastal valley and another on a nearby mountain ridge—can differ by 8 °C in average absolute temperature. Yet both stations experience almost the exact same departure from their own long-term normal during a regional heatwave or cold snap.',
          'By converting every land weather station and ocean buoy observation into an anomaly (departure from its own 1951–1980 reference average), NASA GISS GISTEMP v4 eliminates elevation bias and produces an accurate global spatial average even across sparse polar and ocean regions.',
        ],
      },
      {
        heading: 'Reading the 1880–2024 Observational Record',
        subheading: '1951–1980 Baseline vs. Pre-Industrial Reference',
        paragraphs: [
          'In the NASA GISTEMP v4 historical record, annual global anomalies hovered near −0.2 °C to −0.4 °C in the late 19th and early 20th centuries before climbing steadily after 1975, reaching +1.28 °C above the 1951–1980 baseline in 2024.',
          'When comparing against the IPCC pre-industrial reference (1850–1900), scientists add approximately +0.25 °C to the 1951–1980 anomaly. You can toggle both baselines interactively in our Global Temperature Tracker.',
        ],
      },
    ],
    relatedToolSlugs: ['global-temperature-tracker', 'climate-change-explorer', 'climate-data-visualizer'],
    dataSources: 'NASA Goddard Institute for Space Studies (GISTEMP v4), NOAA National Centers for Environmental Information (NOAAGlobalTemp).',
  },
];

export function getPublishedArticles(): ClimateArticle[] {
  return CLIMATE_ARTICLES.filter((a) => a.status === 'published');
}

export function getArticleBySlug(slug: string): ClimateArticle | undefined {
  return getPublishedArticles().find((a) => a.slug === slug);
}
