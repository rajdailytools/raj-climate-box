// Published historical climate datasets from NASA GISS, NOAA GML, CSIRO/NASA, IPCC AR6, and WMO normals.
// Explicitly labelled as periodic historical records or scenario projections, never as live feeds.

export interface GlobalTempPoint {
  year: number;
  anomalyC: number; // Relative to 1951-1980 baseline (NASA GISTEMP v4)
  smoothedC: number;
}

export const NASA_GISTEMP_SERIES: GlobalTempPoint[] = [
  { year: 1880, anomalyC: -0.17, smoothedC: -0.09 },
  { year: 1890, anomalyC: -0.35, smoothedC: -0.25 },
  { year: 1900, anomalyC: -0.08, smoothedC: -0.20 },
  { year: 1910, anomalyC: -0.43, smoothedC: -0.41 },
  { year: 1920, anomalyC: -0.27, smoothedC: -0.30 },
  { year: 1930, anomalyC: -0.16, smoothedC: -0.19 },
  { year: 1940, anomalyC: 0.12, smoothedC: 0.06 },
  { year: 1950, anomalyC: -0.17, smoothedC: -0.08 },
  { year: 1960, anomalyC: -0.03, smoothedC: 0.03 },
  { year: 1970, anomalyC: 0.03, smoothedC: 0.00 },
  { year: 1980, anomalyC: 0.26, smoothedC: 0.13 },
  { year: 1985, anomalyC: 0.12, smoothedC: 0.22 },
  { year: 1990, anomalyC: 0.45, smoothedC: 0.33 },
  { year: 1995, anomalyC: 0.45, smoothedC: 0.37 },
  { year: 2000, anomalyC: 0.39, smoothedC: 0.50 },
  { year: 2005, anomalyC: 0.68, smoothedC: 0.62 },
  { year: 2010, anomalyC: 0.72, smoothedC: 0.65 },
  { year: 2015, anomalyC: 0.90, smoothedC: 0.83 },
  { year: 2016, anomalyC: 1.01, smoothedC: 0.87 },
  { year: 2018, anomalyC: 0.85, smoothedC: 0.93 },
  { year: 2020, anomalyC: 1.01, smoothedC: 0.95 },
  { year: 2022, anomalyC: 0.89, smoothedC: 1.02 },
  { year: 2023, anomalyC: 1.17, smoothedC: 1.12 },
  { year: 2024, anomalyC: 1.28, smoothedC: 1.19 },
];

export interface Co2Point {
  year: number;
  ppm: number; // NOAA Mauna Loa annual mean CO2 (ppm)
  methanePpb: number; // NOAA Global CH4 annual mean (ppb, interpolated pre-1984 from ice core/NOAA)
}

export const NOAA_CO2_SERIES: Co2Point[] = [
  { year: 1960, ppm: 316.9, methanePpb: 1265 },
  { year: 1965, ppm: 320.0, methanePpb: 1320 },
  { year: 1970, ppm: 325.7, methanePpb: 1395 },
  { year: 1975, ppm: 331.1, methanePpb: 1475 },
  { year: 1980, ppm: 338.8, methanePpb: 1565 },
  { year: 1985, ppm: 346.1, methanePpb: 1656 },
  { year: 1990, ppm: 354.4, methanePpb: 1714 },
  { year: 1995, ppm: 360.8, methanePpb: 1749 },
  { year: 2000, ppm: 369.5, methanePpb: 1773 },
  { year: 2005, ppm: 379.8, methanePpb: 1774 },
  { year: 2010, ppm: 389.9, methanePpb: 1799 },
  { year: 2015, ppm: 400.8, methanePpb: 1834 },
  { year: 2018, ppm: 408.5, methanePpb: 1857 },
  { year: 2020, ppm: 414.2, methanePpb: 1879 },
  { year: 2022, ppm: 418.5, methanePpb: 1912 },
  { year: 2023, ppm: 421.1, methanePpb: 1923 },
  { year: 2024, ppm: 424.6, methanePpb: 1931 },
];

export interface SeaLevelPoint {
  year: number;
  gmslMm: number; // Global Mean Sea Level relative to 1900 baseline (mm), CSIRO tide gauges + NASA satellite altimetry
  rateMmYr: number;
}

export const SEA_LEVEL_SERIES: SeaLevelPoint[] = [
  { year: 1900, gmslMm: 0, rateMmYr: 1.1 },
  { year: 1920, gmslMm: 24, rateMmYr: 1.2 },
  { year: 1940, gmslMm: 52, rateMmYr: 1.4 },
  { year: 1960, gmslMm: 82, rateMmYr: 1.5 },
  { year: 1980, gmslMm: 112, rateMmYr: 1.7 },
  { year: 1993, gmslMm: 136, rateMmYr: 2.6 },
  { year: 2000, gmslMm: 158, rateMmYr: 3.1 },
  { year: 2005, gmslMm: 175, rateMmYr: 3.3 },
  { year: 2010, gmslMm: 191, rateMmYr: 3.4 },
  { year: 2015, gmslMm: 214, rateMmYr: 3.9 },
  { year: 2020, gmslMm: 235, rateMmYr: 4.3 },
  { year: 2023, gmslMm: 249, rateMmYr: 4.5 },
  { year: 2024, gmslMm: 254, rateMmYr: 4.6 },
];

export interface SeaLevelProjection {
  year: number;
  ssp119Meters: number; // Low emissions (IPCC AR6 median relative to 1995-2014)
  ssp245Meters: number; // Intermediate emissions
  ssp585Meters: number; // High emissions
}

export const IPCC_SEA_LEVEL_PROJECTIONS: SeaLevelProjection[] = [
  { year: 2020, ssp119Meters: 0.05, ssp245Meters: 0.05, ssp585Meters: 0.05 },
  { year: 2030, ssp119Meters: 0.09, ssp245Meters: 0.09, ssp585Meters: 0.10 },
  { year: 2040, ssp119Meters: 0.13, ssp245Meters: 0.15, ssp585Meters: 0.16 },
  { year: 2050, ssp119Meters: 0.18, ssp245Meters: 0.20, ssp585Meters: 0.23 },
  { year: 2060, ssp119Meters: 0.22, ssp245Meters: 0.27, ssp585Meters: 0.32 },
  { year: 2070, ssp119Meters: 0.26, ssp245Meters: 0.34, ssp585Meters: 0.42 },
  { year: 2080, ssp119Meters: 0.30, ssp245Meters: 0.41, ssp585Meters: 0.54 },
  { year: 2090, ssp119Meters: 0.34, ssp245Meters: 0.49, ssp585Meters: 0.65 },
  { year: 2100, ssp119Meters: 0.38, ssp245Meters: 0.56, ssp585Meters: 0.77 },
];

export interface CityClimateNormal {
  id: string;
  city: string;
  country: string;
  koppen: string;
  latitude: number;
  annualTempC: number;
  annualRainMm: number;
  annualSunHours: number;
  monthlyTempC: number[]; // Jan..Dec WMO 1991-2020 normals
  monthlyRainMm: number[]; // Jan..Dec
}

export const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const CITY_CLIMATE_NORMALS: CityClimateNormal[] = [
  {
    id: 'new-delhi',
    city: 'New Delhi',
    country: 'India',
    koppen: 'Cwa – Monsoon-influenced Humid Subtropical',
    latitude: 28.61,
    annualTempC: 25.1,
    annualRainMm: 797,
    annualSunHours: 2685,
    monthlyTempC: [14.3, 17.3, 22.8, 29.1, 33.4, 33.8, 31.1, 30.0, 29.3, 26.2, 20.6, 15.6],
    monthlyRainMm: [19, 22, 16, 13, 30, 82, 210, 233, 123, 15, 6, 9],
  },
  {
    id: 'mumbai',
    city: 'Mumbai',
    country: 'India',
    koppen: 'Am – Tropical Monsoon',
    latitude: 19.08,
    annualTempC: 27.6,
    annualRainMm: 2386,
    annualSunHours: 2584,
    monthlyTempC: [24.5, 25.1, 27.2, 29.0, 30.3, 29.1, 27.6, 27.3, 27.7, 28.7, 27.9, 25.9],
    monthlyRainMm: [1, 1, 0, 1, 11, 523, 840, 585, 341, 89, 10, 2],
  },
  {
    id: 'london',
    city: 'London',
    country: 'United Kingdom',
    koppen: 'Cfb – Temperate Oceanic',
    latitude: 51.51,
    annualTempC: 11.7,
    annualRainMm: 615,
    annualSunHours: 1633,
    monthlyTempC: [5.6, 5.9, 8.1, 10.6, 13.7, 16.8, 19.0, 18.7, 15.9, 12.3, 8.4, 5.9],
    monthlyRainMm: [59, 45, 39, 42, 46, 47, 46, 53, 50, 65, 67, 56],
  },
  {
    id: 'new-york',
    city: 'New York City',
    country: 'United States',
    koppen: 'Cfa – Humid Subtropical',
    latitude: 40.71,
    annualTempC: 13.1,
    annualRainMm: 1258,
    annualSunHours: 2535,
    monthlyTempC: [0.9, 2.2, 6.2, 12.1, 17.7, 22.8, 25.6, 24.8, 20.8, 14.7, 8.9, 3.6],
    monthlyRainMm: [92, 81, 109, 104, 101, 115, 117, 116, 109, 111, 91, 112],
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    country: 'Japan',
    koppen: 'Cfa – Humid Subtropical',
    latitude: 35.68,
    annualTempC: 15.8,
    annualRainMm: 1598,
    annualSunHours: 1927,
    monthlyTempC: [5.4, 6.1, 9.4, 14.3, 18.8, 21.9, 25.7, 26.9, 23.3, 18.0, 12.5, 7.7],
    monthlyRainMm: [59, 57, 116, 133, 140, 168, 156, 155, 225, 235, 96, 58],
  },
  {
    id: 'singapore',
    city: 'Singapore',
    country: 'Singapore',
    koppen: 'Af – Tropical Rainforest',
    latitude: 1.35,
    annualTempC: 27.6,
    annualRainMm: 2166,
    annualSunHours: 2022,
    monthlyTempC: [26.5, 27.1, 27.6, 28.0, 28.4, 28.3, 27.9, 27.9, 27.7, 27.7, 27.0, 26.5],
    monthlyRainMm: [222, 105, 152, 165, 171, 135, 146, 151, 156, 174, 258, 331],
  },
  {
    id: 'sydney',
    city: 'Sydney',
    country: 'Australia',
    koppen: 'Cfa – Humid Subtropical',
    latitude: -33.87,
    annualTempC: 18.6,
    annualRainMm: 1213,
    annualSunHours: 2639,
    monthlyTempC: [23.1, 22.9, 21.6, 19.0, 16.0, 13.6, 12.8, 14.0, 16.4, 18.7, 20.3, 22.0],
    monthlyRainMm: [101, 118, 131, 127, 118, 132, 97, 81, 68, 77, 84, 79],
  },
  {
    id: 'reykjavik',
    city: 'Reykjavik',
    country: 'Iceland',
    koppen: 'Cfc – Subpolar Oceanic',
    latitude: 64.15,
    annualTempC: 5.0,
    annualRainMm: 862,
    annualSunHours: 1326,
    monthlyTempC: [0.4, 0.7, 1.3, 3.6, 6.9, 9.8, 11.4, 10.9, 8.2, 4.9, 2.0, 0.5],
    monthlyRainMm: [84, 86, 81, 56, 53, 44, 53, 67, 73, 75, 80, 110],
  },
  {
    id: 'cairo',
    city: 'Cairo',
    country: 'Egypt',
    koppen: 'BWh – Hot Desert',
    latitude: 30.04,
    annualTempC: 22.4,
    annualRainMm: 25,
    annualSunHours: 3451,
    monthlyTempC: [14.0, 15.4, 18.2, 21.8, 25.5, 28.2, 29.0, 29.0, 27.2, 24.1, 19.6, 15.4],
    monthlyRainMm: [5, 4, 4, 1, 1, 0, 0, 0, 0, 1, 4, 5],
  },
  {
    id: 'zurich',
    city: 'Zurich',
    country: 'Switzerland',
    koppen: 'Cfb – Temperate Oceanic / Alpine Margin',
    latitude: 47.37,
    annualTempC: 9.8,
    annualRainMm: 1108,
    annualSunHours: 1694,
    monthlyTempC: [0.9, 1.8, 5.8, 9.6, 13.6, 17.1, 19.0, 18.6, 14.4, 10.0, 4.9, 1.7],
    monthlyRainMm: [63, 60, 71, 80, 128, 128, 126, 119, 87, 85, 76, 85],
  },
  {
    id: 'nairobi',
    city: 'Nairobi',
    country: 'Kenya',
    koppen: 'Cfb – Subtropical Highland',
    latitude: -1.29,
    annualTempC: 19.3,
    annualRainMm: 869,
    annualSunHours: 2492,
    monthlyTempC: [20.1, 20.8, 21.1, 20.3, 19.3, 17.9, 17.1, 17.6, 19.1, 20.2, 19.6, 19.6],
    monthlyRainMm: [58, 50, 92, 219, 177, 35, 18, 24, 31, 55, 154, 101],
  },
  {
    id: 'rio',
    city: 'Rio de Janeiro',
    country: 'Brazil',
    koppen: 'Aw – Tropical Savanna',
    latitude: -22.91,
    annualTempC: 24.3,
    annualRainMm: 1069,
    annualSunHours: 2180,
    monthlyTempC: [27.0, 27.4, 26.6, 25.0, 22.9, 21.8, 21.3, 21.8, 22.6, 23.8, 24.8, 26.1],
    monthlyRainMm: [137, 130, 136, 95, 70, 43, 42, 44, 65, 88, 96, 123],
  },
];

export const CLIMATE_DATA_CITATIONS = {
  temperature: {
    source: 'NASA Goddard Institute for Space Studies (GISTEMP v4)',
    period: '1880–2024 annual global surface temperature anomaly vs. 1951–1980 baseline',
    type: 'Historical Observed Dataset (Periodically Updated)',
  },
  co2: {
    source: 'NOAA Global Monitoring Laboratory (Mauna Loa Observatory)',
    period: '1960–2024 annual mean atmospheric CO₂ (ppm) & global CH₄ (ppb)',
    type: 'Historical Observed Dataset (Periodically Updated)',
  },
  seaLevel: {
    source: 'CSIRO Tide Gauge Reconstruction & NASA Satellite Altimetry / IPCC AR6',
    period: '1900–2024 historical observations & 2020–2100 SSP projections',
    type: 'Historical Dataset & IPCC Model Projections',
  },
  normals: {
    source: 'World Meteorological Organization (WMO) 1991–2020 Standard Climate Normals',
    period: '30-year climatological baseline averages',
    type: 'Climatological Reference Normals',
  },
} as const;
