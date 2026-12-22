import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  CloudRain,
  MapPin,
  RefreshCw,
  Search,
  ShieldAlert,
  Wind,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AirQualityData,
  classifyUsAqi,
  DEFAULT_LOCATIONS,
  evaluateWeatherAlerts,
  ExtendedForecastResult,
  fetchAirQuality,
  fetchExtendedForecast,
  fetchLiveWeather,
  GeoLocation,
  LiveWeatherData,
  searchLocations,
} from '../../services/weatherApi';
import {
  NASA_GISTEMP_SERIES,
  NOAA_CO2_SERIES,
  SEA_LEVEL_SERIES,
} from '../../services/climateData';
import { CopyResultButton } from '../../components/CopyResultButton';

function LocationPickerBar({
  location,
  onSelect,
  onRefresh,
  loading,
}: {
  location: GeoLocation;
  onSelect: (loc: GeoLocation) => void;
  onRefresh: () => void;
  loading: boolean;
}) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeoLocation[]>([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const list = await searchLocations(trimmed);
        setResults(list);
      } catch {
        setResults([]);
      } finally {
        setSearching(false);
      }
    }, 320);
    return () => clearTimeout(timer);
  }, [query]);

  const handleUseGps = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      onSelect({
        id: `gps-${pos.coords.latitude.toFixed(2)}-${pos.coords.longitude.toFixed(2)}`,
        name: 'My Location',
        country: `${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°`,
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      });
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#00E5FF] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any city worldwide..."
            aria-label="Search city"
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white dark:bg-[#0B144A] border border-slate-200 dark:border-[#8B5CF6]/40 text-sm text-slate-900 dark:text-[#F8FAFF] placeholder:text-slate-400 dark:placeholder:text-[#8E9BD6] focus:border-[#00E5FF] focus:outline-none"
          />
          {results.length > 0 && (
            <ul className="absolute z-30 inset-x-0 mt-1.5 rounded-xl bg-white dark:bg-[#0E1854] border border-slate-200 dark:border-[#00E5FF]/40 shadow-2xl overflow-hidden max-h-60 overflow-y-auto">
              {results.map((r) => (
                <li key={r.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelect(r);
                      setQuery('');
                      setResults([]);
                    }}
                    className="w-full px-3.5 py-2.5 text-left hover:bg-blue-50 dark:hover:bg-[#192878] text-sm text-slate-900 dark:text-[#F8FAFF] flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="truncate font-medium">
                      {r.name}
                      {r.admin1 ? `, ${r.admin1}` : ''}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-[#9AA8E5] shrink-0">{r.country}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {searching && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-[#00E5FF]">Searching…</span>
          )}
        </div>
        <button
          type="button"
          onClick={handleUseGps}
          className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl bg-slate-100 dark:bg-[#16236B] border border-slate-200 dark:border-[#8B5CF6]/40 text-xs font-semibold text-slate-800 dark:text-[#F8FAFF] hover:border-[#00E5FF] cursor-pointer whitespace-nowrap"
        >
          <MapPin className="w-4 h-4 text-[#00E5FF]" aria-hidden="true" />
          <span>My Location</span>
        </button>
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] text-white text-xs font-semibold hover:opacity-95 cursor-pointer disabled:opacity-50 whitespace-nowrap"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>Refresh</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {DEFAULT_LOCATIONS.map((preset) => {
          const active = preset.id === location.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelect(preset)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-[#00E5FF] to-[#2563EB] text-[#080E3B]'
                  : 'bg-slate-100 dark:bg-[#111C59] border border-slate-200 dark:border-[#8B5CF6]/30 text-slate-700 dark:text-[#CBD5F5] hover:border-[#00E5FF]'
              }`}
            >
              {preset.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// 1. 15-DAY WEATHER FORECAST TOOL (Real Open-Meteo forecast_days=15)
export function FifteenDayForecastTool() {
  const [location, setLocation] = useState<GeoLocation>(DEFAULT_LOCATIONS[0]);
  const [unit, setUnit] = useState<'C' | 'F'>('C');
  const [data, setData] = useState<ExtendedForecastResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async (loc: GeoLocation) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchExtendedForecast(loc, 15);
      setData(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to load 15-day forecast.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(location);
  }, [location]);

  const toDisp = (c: number) => (unit === 'C' ? c : (c * 9) / 5 + 32);

  const chartData = useMemo(() => {
    if (!data) return [];
    return data.days.map((d) => ({
      date: d.date.slice(5),
      high: Number(toDisp(d.tempMaxC).toFixed(1)),
      low: Number(toDisp(d.tempMinC).toFixed(1)),
      rain: d.precipitationSumMm,
      prob: d.precipitationProbMax,
    }));
  }, [data, unit]);

  const copySummary = data
    ? [
        `15-Day Forecast — ${data.location.name}, ${data.location.country}`,
        ...data.days.map(
          (d) =>
            `${d.date}: ${d.conditionLabel} | ${toDisp(d.tempMinC).toFixed(1)}–${toDisp(d.tempMaxC).toFixed(1)}°${unit} | Rain ${d.precipitationSumMm}mm (${d.precipitationProbMax}%)`
        ),
        `Source: ${data.source}`,
      ].join('\n')
    : '';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#00E5FF]">Live Extended Forecast · {location.name}, {location.country}</p>
          <p className="text-xs text-slate-500 dark:text-[#A5B4FC]">
            Open-Meteo natively supports up to 16 forecast days. Days 1–7 offer higher precision; days 8–15 indicate broader trends.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg p-1 bg-slate-100 dark:bg-[#0B144A] border border-slate-200 dark:border-[#8B5CF6]/40">
            {(['C', 'F'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                  unit === u ? 'bg-[#2563EB] text-white' : 'text-slate-600 dark:text-[#B8C4F5]'
                }`}
              >
                °{u}
              </button>
            ))}
          </div>
          {copySummary && <CopyResultButton text={copySummary} label="Copy 15-Day" />}
        </div>
      </div>

      <LocationPickerBar location={location} onSelect={setLocation} onRefresh={() => load(location)} loading={loading} />

      {error && (
        <div className="p-4 rounded-xl bg-rose-500/15 border border-rose-400/50 text-sm text-rose-200">
          {error}
        </div>
      )}

      {loading ? (
        <div className="h-64 rounded-2xl bg-slate-200/40 dark:bg-[#14206A]/60 animate-pulse" />
      ) : data ? (
        <>
          <div className="p-5 rounded-2xl bg-white dark:bg-[#0B144A]/80 border border-slate-200 dark:border-[#8B5CF6]/35 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-[#F8FAFF] flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-[#00E5FF]" aria-hidden="true" />
                15-Day High / Low Temperature &amp; Precipitation Trend
              </h3>
              <span className="text-[11px] font-data text-slate-500 dark:text-[#9AA8E5]">
                {data.days.length} days · {data.timezone}
              </span>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={chartData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#64748B" strokeOpacity={0.25} />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="#9AA8E5" />
                  <YAxis yAxisId="temp" tick={{ fontSize: 11 }} stroke="#9AA8E5" unit={`°${unit}`} />
                  <YAxis yAxisId="rain" orientation="right" tick={{ fontSize: 11 }} stroke="#00E5FF" unit="mm" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#080E3B',
                      borderColor: '#8B5CF6',
                      borderRadius: 12,
                      color: '#F8FAFF',
                      fontSize: 12,
                    }}
                  />
                  <Bar yAxisId="rain" dataKey="rain" name="Rainfall (mm)" fill="#00E5FF" fillOpacity={0.45} radius={[4, 4, 0, 0]} />
                  <Line yAxisId="temp" type="monotone" dataKey="high" name={`High (°${unit})`} stroke="#FACC15" strokeWidth={2.5} dot={{ r: 3 }} />
                  <Line yAxisId="temp" type="monotone" dataKey="low" name={`Low (°${unit})`} stroke="#8B5CF6" strokeWidth={2.2} dot={{ r: 2.5 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {data.days.map((day) => (
              <div
                key={day.date}
                className="p-4 rounded-xl bg-white dark:bg-[#0D1754]/85 border border-slate-200 dark:border-[#8B5CF6]/30 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-data font-semibold text-[#00E5FF]">{day.date}</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFF] truncate">{day.conditionLabel}</p>
                  <p className="text-[11px] text-slate-500 dark:text-[#9AA8E5] mt-0.5 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1">
                      <CloudRain className="w-3 h-3 text-[#00E5FF]" /> {day.precipitationSumMm} mm ({day.precipitationProbMax}%)
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Wind className="w-3 h-3 text-[#8B5CF6]" /> {day.windSpeedMaxKmh} km/h
                    </span>
                  </p>
                </div>
                <div className="text-right shrink-0 font-data">
                  <p className="text-base font-bold text-[#FACC15]">{toDisp(day.tempMaxC).toFixed(0)}°{unit}</p>
                  <p className="text-xs text-slate-500 dark:text-[#A5B4FC]">{toDisp(day.tempMinC).toFixed(0)}°{unit}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-slate-500 dark:text-[#9AA8E5]">
            Source: {data.source} · Updated {new Date(data.fetchedAt).toLocaleString()}
          </p>
        </>
      ) : null}
    </div>
  );
}

// 2. AIR QUALITY INDEX (AQI) CHECKER (Real Open-Meteo Air Quality API)
export function AirQualityCheckerTool() {
  const [location, setLocation] = useState<GeoLocation>(DEFAULT_LOCATIONS[0]);
  const [data, setData] = useState<AirQualityData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async (loc: GeoLocation) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchAirQuality(loc);
      setData(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to retrieve live air quality data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(location);
  }, [location]);

  const cls = classifyUsAqi(data?.usAqi ?? null);

  const copyText = data
    ? `Air Quality Report — ${data.location.name}, ${data.location.country}\nUS AQI: ${data.usAqi ?? 'N/A'} (${cls.label}) | EU AQI: ${data.europeanAqi ?? 'N/A'}\nPM2.5: ${data.pm2_5 ?? 'N/A'} µg/m³ | PM10: ${data.pm10 ?? 'N/A'} µg/m³ | O₃: ${data.ozone ?? 'N/A'} µg/m³ | NO₂: ${data.nitrogenDioxide ?? 'N/A'} µg/m³\nSource: ${data.source} | Observed: ${data.observedAt}`
    : '';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#22C55E]">Live Atmospheric Air Quality · {location.name}, {location.country}</p>
          <p className="text-xs text-slate-500 dark:text-[#A5B4FC]">
            Real-time pollutant readings from the Open-Meteo / CAMS Global Air Quality API. Never fabricated.
          </p>
        </div>
        {copyText && <CopyResultButton text={copyText} label="Copy AQI" />}
      </div>

      <LocationPickerBar location={location} onSelect={setLocation} onRefresh={() => load(location)} loading={loading} />

      {error && (
        <div className="p-4 rounded-xl bg-rose-500/15 border border-rose-400/50 text-sm text-rose-200">
          {error}
        </div>
      )}

      {loading ? (
        <div className="h-56 rounded-2xl bg-slate-200/40 dark:bg-[#14206A]/60 animate-pulse" />
      ) : data ? (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Hero AQI Gauge Card */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#0B144A]/85 border border-slate-200 dark:border-[#22C55E]/40 flex flex-col items-center justify-center text-center gap-3">
              <div
                className="w-36 h-36 rounded-full flex flex-col items-center justify-center border-4 shadow-lg"
                style={{
                  borderColor: cls.color,
                  boxShadow: `0 0 32px -6px ${cls.color}`,
                }}
              >
                <span className="text-xs uppercase tracking-wider text-slate-500 dark:text-[#9AA8E5]">US AQI</span>
                <span className="text-4xl font-extrabold font-data text-slate-900 dark:text-[#F8FAFF]">
                  {data.usAqi ?? '—'}
                </span>
                <span className="text-[11px] font-semibold" style={{ color: cls.color }}>
                  {cls.label}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-[#CBD5F5] leading-relaxed max-w-xs">
                {cls.guidance}
              </p>
              <p className="text-[11px] font-data text-slate-500 dark:text-[#8E9BD6]">
                European AQI: {data.europeanAqi ?? 'N/A'} · Observed {data.observedAt}
              </p>
            </div>

            {/* Pollutants Grid */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {[
                { label: 'PM2.5', value: data.pm2_5, unit: 'µg/m³', note: 'Fine particles' },
                { label: 'PM10', value: data.pm10, unit: 'µg/m³', note: 'Coarse dust' },
                { label: 'Ozone (O₃)', value: data.ozone, unit: 'µg/m³', note: 'Ground-level ozone' },
                { label: 'NO₂', value: data.nitrogenDioxide, unit: 'µg/m³', note: 'Nitrogen dioxide' },
                { label: 'SO₂', value: data.sulphurDioxide, unit: 'µg/m³', note: 'Sulphur dioxide' },
                { label: 'CO', value: data.carbonMonoxide, unit: 'µg/m³', note: 'Carbon monoxide' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-xl bg-white dark:bg-[#0D1754]/85 border border-slate-200 dark:border-[#8B5CF6]/30 flex flex-col justify-between"
                >
                  <p className="text-xs font-semibold text-slate-500 dark:text-[#9AA8E5]">{item.label}</p>
                  <p className="text-xl font-bold font-data text-slate-900 dark:text-[#F8FAFF] mt-1">
                    {item.value !== null ? item.value : 'N/A'}{' '}
                    <span className="text-[11px] font-normal text-slate-500 dark:text-[#8E9BD6]">{item.value !== null ? item.unit : ''}</span>
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-[#8E9BD6] mt-1">{item.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 24-Hour AQI Trend Chart */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#0B144A]/85 border border-slate-200 dark:border-[#8B5CF6]/35 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-[#F8FAFF]">24-Hour US AQI &amp; PM2.5 Forecast Curve</h3>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.hourly24h} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#64748B" strokeOpacity={0.25} />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} stroke="#9AA8E5" />
                  <YAxis tick={{ fontSize: 11 }} stroke="#9AA8E5" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#080E3B',
                      borderColor: '#22C55E',
                      borderRadius: 12,
                      color: '#F8FAFF',
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="usAqi" name="US AQI" fill="#22C55E" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="pm2_5" name="PM2.5 (µg/m³)" fill="#00E5FF" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 dark:text-[#9AA8E5]">
            Source: {data.source} · Last fetched {new Date(data.fetchedAt).toLocaleString()}
          </p>
        </>
      ) : null}
    </div>
  );
}

// 3. WEATHER ALERT CHECKER (Real threshold advisories from Open-Meteo Live Weather + AQI)
export function WeatherAlertCheckerTool() {
  const [location, setLocation] = useState<GeoLocation>(DEFAULT_LOCATIONS[0]);
  const [weather, setWeather] = useState<LiveWeatherData | null>(null);
  const [aqi, setAqi] = useState<AirQualityData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async (loc: GeoLocation) => {
    setLoading(true);
    setError(null);
    try {
      const [w, a] = await Promise.allSettled([fetchLiveWeather(loc), fetchAirQuality(loc)]);
      if (w.status === 'fulfilled') setWeather(w.value);
      else throw w.reason;
      setAqi(a.status === 'fulfilled' ? a.value : null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to check weather advisories.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(location);
  }, [location]);

  const advisories = useMemo(() => evaluateWeatherAlerts(weather, aqi), [weather, aqi]);

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-amber-500/12 border border-amber-400/40 flex items-start gap-3 text-xs sm:text-sm text-amber-900 dark:text-amber-100">
        <ShieldAlert className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong>Important Notice:</strong> Advisories below are calculated automatically from real Open-Meteo weather and AQI forecast thresholds. They are informational and do not replace official severe-weather warnings issued by your national meteorological agency.
        </p>
      </div>

      <LocationPickerBar location={location} onSelect={setLocation} onRefresh={() => load(location)} loading={loading} />

      {error && (
        <div className="p-4 rounded-xl bg-rose-500/15 border border-rose-400/50 text-sm text-rose-200">{error}</div>
      )}

      {loading ? (
        <div className="h-44 rounded-2xl bg-slate-200/40 dark:bg-[#14206A]/60 animate-pulse" />
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-[#A5B4FC]">
            <span>
              Checked <strong className="text-slate-900 dark:text-[#F8FAFF]">{location.name}, {location.country}</strong> ·{' '}
              {advisories.length} active threshold advisor{advisories.length === 1 ? 'y' : 'ies'}
            </span>
            {weather && <span className="font-data">Model time: {weather.observedAt}</span>}
          </div>

          {advisories.length === 0 ? (
            <div className="p-8 rounded-2xl bg-white dark:bg-[#0D1754]/85 border border-[#22C55E]/40 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-[#22C55E] mx-auto" aria-hidden="true" />
              <h3 className="text-base font-bold text-slate-900 dark:text-[#F8FAFF]">No Elevated Threshold Advisories</h3>
              <p className="text-xs text-slate-600 dark:text-[#CBD5F5] max-w-md mx-auto">
                Current and 7-day forecast readings for {location.name} remain below our heat, freeze, storm, heavy rain, high wind, extreme UV, and poor-AQI screening thresholds.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {advisories.map((alert) => {
                const badgeCls =
                  alert.severity === 'Severe'
                    ? 'bg-rose-500/20 text-rose-600 dark:text-rose-300 border-rose-400/50'
                    : alert.severity === 'Moderate'
                    ? 'bg-amber-500/20 text-amber-700 dark:text-[#FACC15] border-amber-400/50'
                    : 'bg-cyan-500/20 text-cyan-700 dark:text-[#00E5FF] border-cyan-400/50';
                return (
                  <div
                    key={alert.id}
                    className="p-5 rounded-2xl bg-white dark:bg-[#0D1754]/85 border border-slate-200 dark:border-[#8B5CF6]/35 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${badgeCls}`}>
                        {alert.severity}
                      </span>
                      <span className="text-xs font-data text-slate-500 dark:text-[#9AA8E5]">{alert.window}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-[#F8FAFF] flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-[#FACC15] shrink-0" aria-hidden="true" />
                      {alert.title}
                    </h3>
                    <p className="text-sm font-data font-semibold text-[#00E5FF]">{alert.metric}</p>
                    <p className="text-xs text-slate-600 dark:text-[#CBD5F5] leading-relaxed">{alert.detail}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// 4. CLIMATE DATA ANALYZER (Statistical trend analyzer on NASA / NOAA / CSIRO datasets)
type DatasetKey = 'temp' | 'co2' | 'sealevel';

export function ClimateDataAnalyzerTool() {
  const [dataset, setDataset] = useState<DatasetKey>('temp');
  const [startYear, setStartYear] = useState<number>(1960);
  const [endYear, setEndYear] = useState<number>(2024);

  const series = useMemo(() => {
    if (dataset === 'temp') {
      return {
        label: 'Global Temperature Anomaly',
        unit: '°C',
        source: 'NASA GISS GISTEMP v4 (vs. 1951–1980 baseline)',
        points: NASA_GISTEMP_SERIES.map((p) => ({ year: p.year, value: p.anomalyC })),
        color: '#FACC15',
      };
    }
    if (dataset === 'co2') {
      return {
        label: 'Mauna Loa Atmospheric CO₂',
        unit: 'ppm',
        source: 'NOAA Global Monitoring Laboratory',
        points: NOAA_CO2_SERIES.map((p) => ({ year: p.year, value: p.ppm })),
        color: '#00E5FF',
      };
    }
    return {
      label: 'Global Mean Sea Level Change',
      unit: 'mm',
      source: 'CSIRO / NASA Satellite Altimetry & Tide Gauges',
      points: SEA_LEVEL_SERIES.map((p) => ({ year: p.year, value: p.gmslMm })),
      color: '#22C55E',
    };
  }, [dataset]);

  const minAvail = series.points[0].year;
  const maxAvail = series.points[series.points.length - 1].year;

  const filtered = useMemo(() => {
    const lo = Math.max(minAvail, Math.min(startYear, endYear));
    const hi = Math.min(maxAvail, Math.max(startYear, endYear));
    return series.points.filter((p) => p.year >= lo && p.year <= hi);
  }, [series, startYear, endYear, minAvail, maxAvail]);

  const stats = useMemo(() => {
    if (filtered.length < 2) return null;
    const values = filtered.map((p) => p.value);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const delta = values[values.length - 1] - values[0];

    // Ordinary least squares linear regression slope (units per decade)
    const meanX = filtered.reduce((s, p) => s + p.year, 0) / filtered.length;
    let num = 0;
    let den = 0;
    for (const p of filtered) {
      num += (p.year - meanX) * (p.value - mean);
      den += (p.year - meanX) ** 2;
    }
    const slopePerYear = den > 0 ? num / den : 0;
    return {
      mean,
      min,
      max,
      delta,
      slopePerDecade: slopePerYear * 10,
      count: filtered.length,
    };
  }, [filtered]);

  const handleDatasetChange = (next: DatasetKey) => {
    setDataset(next);
    if (next === 'co2') {
      setStartYear(1960);
      setEndYear(2024);
    } else if (next === 'sealevel') {
      setStartYear(1900);
      setEndYear(2024);
    } else {
      setStartYear(1880);
      setEndYear(2024);
    }
  };

  const copySummary = stats
    ? `${series.label} (${startYear}–${endYear})\nMean: ${stats.mean.toFixed(2)} ${series.unit} | Min: ${stats.min.toFixed(2)} | Max: ${stats.max.toFixed(2)}\nTotal Change: ${stats.delta >= 0 ? '+' : ''}${stats.delta.toFixed(2)} ${series.unit} | Linear Trend: ${stats.slopePerDecade >= 0 ? '+' : ''}${stats.slopePerDecade.toFixed(3)} ${series.unit}/decade\nSource: ${series.source}`
    : '';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-6 space-y-1.5">
          <label className="text-xs font-semibold text-slate-600 dark:text-[#A5B4FC]">Published Dataset</label>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'temp', label: 'Temp Anomaly (°C)' },
                { id: 'co2', label: 'CO₂ (ppm)' },
                { id: 'sealevel', label: 'Sea Level (mm)' },
              ] as Array<{ id: DatasetKey; label: string }>
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleDatasetChange(opt.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  dataset === opt.id
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] text-white'
                    : 'bg-slate-100 dark:bg-[#111C59] border border-slate-200 dark:border-[#8B5CF6]/35 text-slate-700 dark:text-[#CBD5F5]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-3 space-y-1.5">
          <label htmlFor="cda-start" className="text-xs font-semibold text-slate-600 dark:text-[#A5B4FC]">
            Start Year ({minAvail}–{maxAvail})
          </label>
          <input
            id="cda-start"
            type="number"
            min={minAvail}
            max={maxAvail}
            value={startYear}
            onChange={(e) => setStartYear(Number(e.target.value))}
            className="w-full h-10 px-3 rounded-xl bg-white dark:bg-[#0B144A] border border-slate-200 dark:border-[#8B5CF6]/40 text-sm font-data text-slate-900 dark:text-[#F8FAFF]"
          />
        </div>

        <div className="md:col-span-3 space-y-1.5">
          <label htmlFor="cda-end" className="text-xs font-semibold text-slate-600 dark:text-[#A5B4FC]">
            End Year ({minAvail}–{maxAvail})
          </label>
          <input
            id="cda-end"
            type="number"
            min={minAvail}
            max={maxAvail}
            value={endYear}
            onChange={(e) => setEndYear(Number(e.target.value))}
            className="w-full h-10 px-3 rounded-xl bg-white dark:bg-[#0B144A] border border-slate-200 dark:border-[#8B5CF6]/40 text-sm font-data text-slate-900 dark:text-[#F8FAFF]"
          />
        </div>
      </div>

      {stats && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
            {[
              { label: 'Mean Value', val: `${stats.mean.toFixed(2)} ${series.unit}` },
              { label: 'Minimum', val: `${stats.min.toFixed(2)} ${series.unit}` },
              { label: 'Maximum', val: `${stats.max.toFixed(2)} ${series.unit}` },
              { label: 'Net Change', val: `${stats.delta >= 0 ? '+' : ''}${stats.delta.toFixed(2)} ${series.unit}` },
              { label: 'OLS Trend / Decade', val: `${stats.slopePerDecade >= 0 ? '+' : ''}${stats.slopePerDecade.toFixed(3)} ${series.unit}` },
            ].map((m) => (
              <div
                key={m.label}
                className="p-4 rounded-xl bg-white dark:bg-[#0D1754]/85 border border-slate-200 dark:border-[#8B5CF6]/35"
              >
                <p className="text-[11px] text-slate-500 dark:text-[#9AA8E5]">{m.label}</p>
                <p className="text-lg font-bold font-data text-[#00E5FF] mt-1">{m.val}</p>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#0B144A]/85 border border-slate-200 dark:border-[#8B5CF6]/35 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-[#F8FAFF] flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#00E5FF]" aria-hidden="true" />
                {series.label} ({filtered[0].year}–{filtered[filtered.length - 1].year})
              </h3>
              <CopyResultButton text={copySummary} label="Copy Analysis" />
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={filtered} margin={{ top: 8, right: 12, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="cdaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={series.color} stopOpacity={0.42} />
                      <stop offset="95%" stopColor={series.color} stopOpacity={0.04} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#64748B" strokeOpacity={0.25} />
                  <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#9AA8E5" />
                  <YAxis tick={{ fontSize: 11 }} stroke="#9AA8E5" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#080E3B',
                      borderColor: series.color,
                      borderRadius: 12,
                      color: '#F8FAFF',
                      fontSize: 12,
                    }}
                  />
                  <Area type="monotone" dataKey="value" name={`${series.label} (${series.unit})`} stroke={series.color} strokeWidth={2.4} fill="url(#cdaGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 dark:text-[#9AA8E5]">
            Published historical dataset (not live sensor stream): {series.source} · Sampled points: {stats.count}
          </p>
        </>
      )}
    </div>
  );
}
