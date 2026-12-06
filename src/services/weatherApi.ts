export interface GeoLocation {
  id: string;
  name: string;
  admin1?: string;
  country: string;
  countryCode?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
  elevation?: number;
}

export interface LiveWeatherData {
  location: GeoLocation;
  temperatureC: number;
  feelsLikeC: number;
  humidity: number;
  windSpeedKmh: number;
  windGustsKmh: number;
  windDirectionDeg: number;
  windDirectionCardinal: string;
  pressureHpa: number;
  uvIndex: number;
  uvMaxToday: number;
  visibilityKm: number;
  cloudCover: number;
  precipitationMm: number;
  weatherCode: number;
  conditionLabel: string;
  isDay: boolean;
  sunrise: string;
  sunset: string;
  daylightDurationSec: number;
  dewPointC: number;
  observedAt: string;
  fetchedAt: string;
  timezone: string;
  source: string;
  hourlyPreview: Array<{
    time: string;
    label: string;
    tempC: number;
    precipProb: number;
    uvIndex: number;
    windKmh: number;
  }>;
  daily: Array<{
    date: string;
    weatherCode: number;
    conditionLabel: string;
    tempMaxC: number;
    tempMinC: number;
    precipitationSumMm: number;
    precipitationProbMax: number;
    windSpeedMaxKmh: number;
    uvIndexMax: number;
    sunrise: string;
    sunset: string;
  }>;
}

export interface HistoricalWeatherDay {
  date: string;
  tempMaxC: number;
  tempMinC: number;
  tempMeanC: number;
  precipitationMm: number;
  windMaxKmh: number;
  radiationMjM2: number;
}

export interface MapStationReading {
  id: string;
  name: string;
  country: string;
  region: string;
  latitude: number;
  longitude: number;
  tempC: number;
  windKmh: number;
  windDirectionDeg: number;
  precipitationMm: number;
  humidity: number;
  weatherCode: number;
  conditionLabel: string;
  climateZone: string;
  anomalyRefC: number;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const memoryCache = new Map<string, CacheEntry<unknown>>();

function getCached<T>(key: string): T | null {
  const entry = memoryCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    memoryCache.delete(key);
    return null;
  }
  return entry.value as T;
}

function setCached<T>(key: string, value: T, ttlMs: number) {
  memoryCache.set(key, { value, expiresAt: Date.now() + ttlMs });
}

export function decodeWmoWeather(code: number): string {
  const map: Record<number, string> = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    56: 'Light freezing drizzle',
    57: 'Dense freezing drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    66: 'Light freezing rain',
    67: 'Heavy freezing rain',
    71: 'Slight snow fall',
    73: 'Moderate snow fall',
    75: 'Heavy snow fall',
    77: 'Snow grains',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail',
  };
  return map[code] ?? 'Variable conditions';
}

export function degreesToCompass(deg: number): string {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const normalized = ((deg % 360) + 360) % 360;
  return dirs[Math.round(normalized / 22.5) % 16];
}

export const DEFAULT_LOCATIONS: GeoLocation[] = [
  { id: 'new-delhi', name: 'New Delhi', admin1: 'Delhi', country: 'India', countryCode: 'IN', latitude: 28.6139, longitude: 77.209, timezone: 'Asia/Kolkata' },
  { id: 'london', name: 'London', admin1: 'England', country: 'United Kingdom', countryCode: 'GB', latitude: 51.5072, longitude: -0.1276, timezone: 'Europe/London' },
  { id: 'new-york', name: 'New York', admin1: 'New York', country: 'United States', countryCode: 'US', latitude: 40.7128, longitude: -74.006, timezone: 'America/New_York' },
  { id: 'tokyo', name: 'Tokyo', admin1: 'Tokyo', country: 'Japan', countryCode: 'JP', latitude: 35.6762, longitude: 139.6503, timezone: 'Asia/Tokyo' },
  { id: 'singapore', name: 'Singapore', country: 'Singapore', countryCode: 'SG', latitude: 1.3521, longitude: 103.8198, timezone: 'Asia/Singapore' },
  { id: 'sydney', name: 'Sydney', admin1: 'New South Wales', country: 'Australia', countryCode: 'AU', latitude: -33.8688, longitude: 151.2093, timezone: 'Australia/Sydney' },
];

export const GLOBAL_MAP_STATIONS: Array<{
  id: string;
  name: string;
  country: string;
  region: string;
  latitude: number;
  longitude: number;
  climateZone: string;
  anomalyRefC: number;
}> = [
  { id: 'st-nyc', name: 'New York', country: 'USA', region: 'North America', latitude: 40.71, longitude: -74.01, climateZone: 'Humid Subtropical (Cfa)', anomalyRefC: 1.4 },
  { id: 'st-sfo', name: 'San Francisco', country: 'USA', region: 'North America', latitude: 37.77, longitude: -122.42, climateZone: 'Mediterranean (Csb)', anomalyRefC: 1.2 },
  { id: 'st-anc', name: 'Anchorage', country: 'USA', region: 'Arctic / Subarctic', latitude: 61.22, longitude: -149.9, climateZone: 'Subarctic (Dsc)', anomalyRefC: 2.3 },
  { id: 'st-mex', name: 'Mexico City', country: 'Mexico', region: 'North America', latitude: 19.43, longitude: -99.13, climateZone: 'Subtropical Highland (Cwb)', anomalyRefC: 1.3 },
  { id: 'st-rio', name: 'Rio de Janeiro', country: 'Brazil', region: 'South America', latitude: -22.91, longitude: -43.17, climateZone: 'Tropical Savanna (Aw)', anomalyRefC: 1.1 },
  { id: 'st-bue', name: 'Buenos Aires', country: 'Argentina', region: 'South America', latitude: -34.6, longitude: -58.38, climateZone: 'Humid Subtropical (Cfa)', anomalyRefC: 1.0 },
  { id: 'st-lon', name: 'London', country: 'UK', region: 'Europe', latitude: 51.51, longitude: -0.13, climateZone: 'Temperate Oceanic (Cfb)', anomalyRefC: 1.6 },
  { id: 'st-rek', name: 'Reykjavik', country: 'Iceland', region: 'North Atlantic', latitude: 64.15, longitude: -21.94, climateZone: 'Subpolar Oceanic (Cfc)', anomalyRefC: 1.9 },
  { id: 'st-zur', name: 'Zurich', country: 'Switzerland', region: 'Europe', latitude: 47.37, longitude: 8.54, climateZone: 'Oceanic / Alpine (Cfb)', anomalyRefC: 2.1 },
  { id: 'st-cai', name: 'Cairo', country: 'Egypt', region: 'Middle East & Africa', latitude: 30.04, longitude: 31.24, climateZone: 'Hot Desert (BWh)', anomalyRefC: 1.8 },
  { id: 'st-nbo', name: 'Nairobi', country: 'Kenya', region: 'Africa', latitude: -1.29, longitude: 36.82, climateZone: 'Subtropical Highland (Cfb)', anomalyRefC: 1.1 },
  { id: 'st-cpt', name: 'Cape Town', country: 'South Africa', region: 'Africa', latitude: -33.92, longitude: 18.42, climateZone: 'Mediterranean (Csb)', anomalyRefC: 1.2 },
  { id: 'st-del', name: 'New Delhi', country: 'India', region: 'South Asia', latitude: 28.61, longitude: 77.21, climateZone: 'Monsoon Subtropical (Cwa)', anomalyRefC: 1.5 },
  { id: 'st-bom', name: 'Mumbai', country: 'India', region: 'South Asia', latitude: 19.08, longitude: 72.88, climateZone: 'Tropical Monsoon (Am)', anomalyRefC: 1.2 },
  { id: 'st-sin', name: 'Singapore', country: 'Singapore', region: 'Southeast Asia', latitude: 1.35, longitude: 103.82, climateZone: 'Tropical Rainforest (Af)', anomalyRefC: 1.1 },
  { id: 'st-tyo', name: 'Tokyo', country: 'Japan', region: 'East Asia', latitude: 35.68, longitude: 139.65, climateZone: 'Humid Subtropical (Cfa)', anomalyRefC: 1.7 },
  { id: 'st-syd', name: 'Sydney', country: 'Australia', region: 'Oceania', latitude: -33.87, longitude: 151.21, climateZone: 'Humid Subtropical (Cfa)', anomalyRefC: 1.3 },
  { id: 'st-sva', name: 'Longyearbyen', country: 'Svalbard', region: 'High Arctic', latitude: 78.22, longitude: 15.63, climateZone: 'Polar Tundra (ET)', anomalyRefC: 3.4 },
];

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 10000): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(`Weather service responded with status ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export async function searchLocations(query: string): Promise<GeoLocation[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const cacheKey = `geo:${trimmed.toLowerCase()}`;
  const cached = getCached<GeoLocation[]>(cacheKey);
  if (cached) return cached;

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=6&language=en&format=json`;
  const data = await fetchJsonWithTimeout<{
    results?: Array<{
      id: number;
      name: string;
      admin1?: string;
      country: string;
      country_code?: string;
      latitude: number;
      longitude: number;
      timezone?: string;
      elevation?: number;
    }>;
  }>(url);

  const results: GeoLocation[] = (data.results ?? []).map((item) => ({
    id: String(item.id),
    name: item.name,
    admin1: item.admin1,
    country: item.country,
    countryCode: item.country_code,
    latitude: item.latitude,
    longitude: item.longitude,
    timezone: item.timezone,
    elevation: item.elevation,
  }));

  setCached(cacheKey, results, 30 * 60 * 1000);
  return results;
}

export async function fetchLiveWeather(location: GeoLocation): Promise<LiveWeatherData> {
  const cacheKey = `weather:${location.latitude.toFixed(3)},${location.longitude.toFixed(3)}`;
  const cached = getCached<LiveWeatherData>(cacheKey);
  if (cached) return cached;

  const params = new URLSearchParams({
    latitude: location.latitude.toFixed(4),
    longitude: location.longitude.toFixed(4),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'cloud_cover',
      'surface_pressure',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
    ].join(','),
    hourly: [
      'temperature_2m',
      'dew_point_2m',
      'precipitation_probability',
      'visibility',
      'uv_index',
      'wind_speed_10m',
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'sunrise',
      'sunset',
      'daylight_duration',
      'uv_index_max',
      'precipitation_sum',
      'precipitation_probability_max',
      'wind_speed_10m_max',
    ].join(','),
    timezone: 'auto',
    forecast_days: '7',
  });

  const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
  const raw = await fetchJsonWithTimeout<{
    timezone: string;
    current: {
      time: string;
      temperature_2m: number;
      relative_humidity_2m: number;
      apparent_temperature: number;
      is_day: number;
      precipitation: number;
      weather_code: number;
      cloud_cover: number;
      surface_pressure: number;
      wind_speed_10m: number;
      wind_direction_10m: number;
      wind_gusts_10m: number;
    };
    hourly: {
      time: string[];
      temperature_2m: number[];
      dew_point_2m: number[];
      precipitation_probability: number[];
      visibility: number[];
      uv_index: number[];
      wind_speed_10m: number[];
    };
    daily: {
      time: string[];
      weather_code: number[];
      temperature_2m_max: number[];
      temperature_2m_min: number[];
      sunrise: string[];
      sunset: string[];
      daylight_duration: number[];
      uv_index_max: number[];
      precipitation_sum: number[];
      precipitation_probability_max: number[];
      wind_speed_10m_max: number[];
    };
  }>(url);

  const currentHourPrefix = raw.current.time.slice(0, 13);
  let currentHourIndex = raw.hourly.time.findIndex((t) => t.startsWith(currentHourPrefix));
  if (currentHourIndex < 0) currentHourIndex = 0;

  const visibilityM = raw.hourly.visibility?.[currentHourIndex] ?? 10000;
  const uvNow = raw.hourly.uv_index?.[currentHourIndex] ?? 0;
  const dewPoint = raw.hourly.dew_point_2m?.[currentHourIndex] ?? raw.current.temperature_2m - 4;

  const hourlyPreview = raw.hourly.time
    .slice(currentHourIndex, currentHourIndex + 12)
    .map((timeStr, idx) => {
      const i = currentHourIndex + idx;
      return {
        time: timeStr,
        label: timeStr.slice(11, 16),
        tempC: Number((raw.hourly.temperature_2m[i] ?? 0).toFixed(1)),
        precipProb: raw.hourly.precipitation_probability[i] ?? 0,
        uvIndex: Number((raw.hourly.uv_index[i] ?? 0).toFixed(1)),
        windKmh: Number((raw.hourly.wind_speed_10m[i] ?? 0).toFixed(1)),
      };
    });

  const daily = raw.daily.time.map((date, i) => ({
    date,
    weatherCode: raw.daily.weather_code[i] ?? 0,
    conditionLabel: decodeWmoWeather(raw.daily.weather_code[i] ?? 0),
    tempMaxC: Number((raw.daily.temperature_2m_max[i] ?? 0).toFixed(1)),
    tempMinC: Number((raw.daily.temperature_2m_min[i] ?? 0).toFixed(1)),
    precipitationSumMm: Number((raw.daily.precipitation_sum[i] ?? 0).toFixed(1)),
    precipitationProbMax: raw.daily.precipitation_probability_max[i] ?? 0,
    windSpeedMaxKmh: Number((raw.daily.wind_speed_10m_max[i] ?? 0).toFixed(1)),
    uvIndexMax: Number((raw.daily.uv_index_max[i] ?? 0).toFixed(1)),
    sunrise: raw.daily.sunrise[i] ?? '',
    sunset: raw.daily.sunset[i] ?? '',
  }));

  const result: LiveWeatherData = {
    location: { ...location, timezone: raw.timezone },
    temperatureC: Number(raw.current.temperature_2m.toFixed(1)),
    feelsLikeC: Number(raw.current.apparent_temperature.toFixed(1)),
    humidity: Math.round(raw.current.relative_humidity_2m),
    windSpeedKmh: Number(raw.current.wind_speed_10m.toFixed(1)),
    windGustsKmh: Number(raw.current.wind_gusts_10m.toFixed(1)),
    windDirectionDeg: Math.round(raw.current.wind_direction_10m),
    windDirectionCardinal: degreesToCompass(raw.current.wind_direction_10m),
    pressureHpa: Number(raw.current.surface_pressure.toFixed(1)),
    uvIndex: Number(uvNow.toFixed(1)),
    uvMaxToday: Number((raw.daily.uv_index_max[0] ?? uvNow).toFixed(1)),
    visibilityKm: Number((visibilityM / 1000).toFixed(1)),
    cloudCover: Math.round(raw.current.cloud_cover),
    precipitationMm: Number(raw.current.precipitation.toFixed(1)),
    weatherCode: raw.current.weather_code,
    conditionLabel: decodeWmoWeather(raw.current.weather_code),
    isDay: raw.current.is_day === 1,
    sunrise: raw.daily.sunrise[0] ?? '',
    sunset: raw.daily.sunset[0] ?? '',
    daylightDurationSec: raw.daily.daylight_duration[0] ?? 43200,
    dewPointC: Number(dewPoint.toFixed(1)),
    observedAt: raw.current.time,
    fetchedAt: new Date().toISOString(),
    timezone: raw.timezone,
    source: 'Open-Meteo Meteorological API (WMO / NOAA / ECMWF blends)',
    hourlyPreview,
    daily,
  };

  setCached(cacheKey, result, 5 * 60 * 1000);
  return result;
}

export async function fetchGlobalStationBatch(): Promise<MapStationReading[]> {
  const cacheKey = 'global-map-stations-v1';
  const cached = getCached<MapStationReading[]>(cacheKey);
  if (cached) return cached;

  const lats = GLOBAL_MAP_STATIONS.map((s) => s.latitude.toFixed(2)).join(',');
  const lons = GLOBAL_MAP_STATIONS.map((s) => s.longitude.toFixed(2)).join(',');

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m&timezone=auto`;

  const raw = await fetchJsonWithTimeout<
    Array<{
      current: {
        temperature_2m: number;
        relative_humidity_2m: number;
        precipitation: number;
        weather_code: number;
        wind_speed_10m: number;
        wind_direction_10m: number;
      };
    }>
  >(url, 12000);

  const list = Array.isArray(raw) ? raw : [raw];
  const mapped: MapStationReading[] = GLOBAL_MAP_STATIONS.map((station, idx) => {
    const item = list[idx]?.current;
    return {
      ...station,
      tempC: item ? Number(item.temperature_2m.toFixed(1)) : 0,
      windKmh: item ? Number(item.wind_speed_10m.toFixed(1)) : 0,
      windDirectionDeg: item ? Math.round(item.wind_direction_10m) : 0,
      precipitationMm: item ? Number(item.precipitation.toFixed(1)) : 0,
      humidity: item ? Math.round(item.relative_humidity_2m) : 0,
      weatherCode: item ? item.weather_code : 0,
      conditionLabel: item ? decodeWmoWeather(item.weather_code) : 'Unavailable',
    };
  });

  setCached(cacheKey, mapped, 10 * 60 * 1000);
  return mapped;
}

export async function fetchHistoricalWeather(
  latitude: number,
  longitude: number,
  startDate: string,
  endDate: string
): Promise<HistoricalWeatherDay[]> {
  const cacheKey = `hist:${latitude.toFixed(2)},${longitude.toFixed(2)}:${startDate}:${endDate}`;
  const cached = getCached<HistoricalWeatherDay[]>(cacheKey);
  if (cached) return cached;

  const params = new URLSearchParams({
    latitude: latitude.toFixed(4),
    longitude: longitude.toFixed(4),
    start_date: startDate,
    end_date: endDate,
    daily: 'temperature_2m_max,temperature_2m_min,temperature_2m_mean,precipitation_sum,wind_speed_10m_max,shortwave_radiation_sum',
    timezone: 'auto',
  });

  const url = `https://archive-api.open-meteo.com/v1/archive?${params.toString()}`;
  const raw = await fetchJsonWithTimeout<{
    daily?: {
      time: string[];
      temperature_2m_max: Array<number | null>;
      temperature_2m_min: Array<number | null>;
      temperature_2m_mean: Array<number | null>;
      precipitation_sum: Array<number | null>;
      wind_speed_10m_max: Array<number | null>;
      shortwave_radiation_sum: Array<number | null>;
    };
  }>(url, 12000);

  if (!raw.daily?.time?.length) {
    throw new Error('No archived meteorological records were returned for this date range.');
  }

  const days: HistoricalWeatherDay[] = raw.daily.time.map((date, i) => ({
    date,
    tempMaxC: Number((raw.daily!.temperature_2m_max[i] ?? 0).toFixed(1)),
    tempMinC: Number((raw.daily!.temperature_2m_min[i] ?? 0).toFixed(1)),
    tempMeanC: Number((raw.daily!.temperature_2m_mean[i] ?? 0).toFixed(1)),
    precipitationMm: Number((raw.daily!.precipitation_sum[i] ?? 0).toFixed(1)),
    windMaxKmh: Number((raw.daily!.wind_speed_10m_max[i] ?? 0).toFixed(1)),
    radiationMjM2: Number((raw.daily!.shortwave_radiation_sum[i] ?? 0).toFixed(1)),
  }));

  setCached(cacheKey, days, 30 * 60 * 1000);
  return days;
}
