import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Cloud,
  Compass,
  Droplets,
  Eye,
  Gauge,
  LocateFixed,
  RefreshCw,
  Search,
  Sun,
  Sunrise,
  Sunset,
  Thermometer,
  Wind,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  DEFAULT_LOCATIONS,
  GeoLocation,
  LiveWeatherData,
  searchLocations,
} from '../services/weatherApi';
import { formatTemp, formatWind, TempUnit, useWeather } from '../hooks/useWeather';
import { classifyUvIndex } from '../utils/calculations';
import { CopyResultButton } from './CopyResultButton';

interface LiveWeatherDashboardProps {
  externalWeatherState?: ReturnType<typeof useWeather>;
  compact?: boolean;
}

export function LiveWeatherDashboard({
  externalWeatherState,
  compact = false,
}: LiveWeatherDashboardProps) {
  const internalState = useWeather(DEFAULT_LOCATIONS[0]);
  const {
    location,
    weather,
    loading,
    error,
    unit,
    setUnit,
    geoPending,
    selectLocation,
    refresh,
    requestCurrentLocation,
  } = externalWeatherState ?? internalState;

  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<GeoLocation[]>([]);
  const [searching, setSearching] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await searchLocations(trimmed);
        setSuggestions(res);
        setDropdownOpen(true);
      } catch {
        setSuggestions([]);
      } finally {
        setSearching(false);
      }
    }, 280);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleChooseSuggestion = (loc: GeoLocation) => {
    selectLocation(loc);
    setQuery('');
    setDropdownOpen(false);
  };

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (suggestions.length > 0) {
      handleChooseSuggestion(suggestions[0]);
      return;
    }
    if (query.trim().length >= 2) {
      setSearching(true);
      try {
        const res = await searchLocations(query.trim());
        if (res.length > 0) {
          handleChooseSuggestion(res[0]);
        }
      } finally {
        setSearching(false);
      }
    }
  };

  const buildCopyText = (w: LiveWeatherData, u: TempUnit) =>
    [
      `RajClimateBox Live Weather — ${w.location.name}, ${w.location.country}`,
      `Condition: ${w.conditionLabel}`,
      `Temperature: ${formatTemp(w.temperatureC, u)} (Feels like ${formatTemp(w.feelsLikeC, u)})`,
      `Humidity: ${w.humidity}% · Dew Point: ${formatTemp(w.dewPointC, u)}`,
      `Wind: ${formatWind(w.windSpeedKmh, u)} ${w.windDirectionCardinal} (${w.windDirectionDeg}°)`,
      `Pressure: ${w.pressureHpa} hPa · UV Index: ${w.uvIndex} · Visibility: ${w.visibilityKm} km · Cloud Cover: ${w.cloudCover}%`,
      `Sunrise: ${w.sunrise.slice(11, 16)} · Sunset: ${w.sunset.slice(11, 16)}`,
      `Source: ${w.source} · Observed: ${w.observedAt.replace('T', ' ')}`,
    ].join('\n');

  const uvMeta = weather ? classifyUvIndex(weather.uvIndex) : null;

  return (
    <div className="rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] overflow-hidden">
      {/* Control Toolbar */}
      <div className="p-5 sm:p-6 border-b border-[#D2E7DC] dark:border-[#214034] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div ref={searchBoxRef} className="relative flex-1 max-w-xl">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#4F6B5D] dark:text-[#8AA697] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => suggestions.length > 0 && setDropdownOpen(true)}
                placeholder="Search any city or location (e.g., Tokyo, Reykjavik, Mumbai)..."
                aria-label="Search city for live weather"
                className="w-full h-11 pl-10 pr-4 text-sm rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-[#163326] dark:text-[#E8F4ED] placeholder:text-[#6B8778] focus:border-[#15803D] dark:focus:border-[#84CC16] focus:outline-none transition-colors"
              />
            </div>
            <button
              type="submit"
              className="h-11 px-4 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {searching ? 'Searching...' : 'Search'}
            </button>
          </form>

          {dropdownOpen && suggestions.length > 0 && (
            <ul
              role="listbox"
              aria-label="City search suggestions"
              className="absolute z-30 mt-2 w-full rounded-xl bg-white dark:bg-[#0D2430] border border-[#D2E7DC] dark:border-[#214034] shadow-lg overflow-hidden"
            >
              {suggestions.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => handleChooseSuggestion(s)}
                    className="w-full px-4 py-2.5 text-left text-sm flex items-center justify-between gap-2 hover:bg-[#F3FAF6] dark:hover:bg-[#133342] transition-colors cursor-pointer"
                  >
                    <span className="font-medium text-[#163326] dark:text-[#E8F4ED] truncate">
                      {s.name}
                      {s.admin1 ? `, ${s.admin1}` : ''}
                    </span>
                    <span className="text-xs text-[#4F6B5D] dark:text-[#9DB8A9] font-data whitespace-nowrap shrink-0">
                      {s.country} · {s.latitude.toFixed(1)}°, {s.longitude.toFixed(1)}°
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={requestCurrentLocation}
            disabled={geoPending}
            className="inline-flex items-center gap-2 h-10 px-3.5 rounded-lg border border-[#D2E7DC] dark:border-[#214034] bg-[#F3FAF6] dark:bg-[#0B1712] text-xs font-semibold text-[#163326] dark:text-[#E8F4ED] hover:border-[#15803D] dark:hover:border-[#84CC16] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            <LocateFixed className="w-3.5 h-3.5 text-[#15803D] dark:text-[#84CC16]" aria-hidden="true" />
            <span>{geoPending ? 'Locating...' : 'Use My Location'}</span>
          </button>

          <div
            role="group"
            aria-label="Temperature unit toggle"
            className="inline-flex items-center p-1 rounded-lg bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034]"
          >
            <button
              type="button"
              onClick={() => setUnit('C')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                unit === 'C'
                  ? 'bg-[#15803D] text-white'
                  : 'text-[#4F6B5D] dark:text-[#9DB8A9] hover:text-[#163326] dark:hover:text-white'
              }`}
            >
              °C
            </button>
            <button
              type="button"
              onClick={() => setUnit('F')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                unit === 'F'
                  ? 'bg-[#15803D] text-white'
                  : 'text-[#4F6B5D] dark:text-[#9DB8A9] hover:text-[#163326] dark:hover:text-white'
              }`}
            >
              °F
            </button>
          </div>

          <button
            type="button"
            onClick={refresh}
            aria-label="Refresh weather data"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D2E7DC] dark:border-[#214034] bg-[#F3FAF6] dark:bg-[#0B1712] text-[#163326] dark:text-[#E8F4ED] hover:border-[#15803D] dark:hover:border-[#84CC16] transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Quick Global Presets */}
      <div className="px-5 sm:px-6 py-3 border-b border-[#E3F0E8] dark:border-[#1B352A] bg-[#FAFDFD] dark:bg-[#0C222D] flex items-center gap-2 overflow-x-auto">
        <span className="text-xs font-medium text-[#4F6B5D] dark:text-[#8AA697] whitespace-nowrap shrink-0 mr-1">
          Quick cities:
        </span>
        {DEFAULT_LOCATIONS.map((city) => {
          const active = location.name === city.name;
          return (
            <button
              key={city.id}
              type="button"
              onClick={() => selectLocation(city)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#15803D]/12 dark:bg-[#84CC16]/15 text-[#15803D] dark:text-[#84CC16] font-semibold'
                  : 'text-[#4F6B5D] dark:text-[#9DB8A9] hover:bg-[#E3F0E8] dark:hover:bg-[#133342]'
              }`}
            >
              {city.name}
            </button>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="p-5 sm:p-6">
        {loading && !weather && (
          <div className="space-y-5" aria-live="polite" aria-busy="true">
            <div className="h-24 rounded-xl bg-[#E3F0E8] dark:bg-[#163644] animate-pulse" />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="h-20 rounded-xl bg-[#E3F0E8] dark:bg-[#163644] animate-pulse" />
              ))}
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="p-5 rounded-xl border border-amber-300 dark:border-amber-700/60 bg-amber-50/70 dark:bg-amber-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED]">
                  Live weather service temporarily unreachable
                </p>
                <p className="text-xs text-[#4F6B5D] dark:text-[#9DB8A9] mt-1">
                  {error} RajClimateBox never displays fabricated weather numbers in place of live observations.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={refresh}
              className="px-4 py-2 rounded-lg bg-[#15803D] text-white text-xs font-semibold hover:bg-[#166534] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Retry Live Fetch
            </button>
          </div>
        )}

        {weather && (
          <div className="space-y-6">
            {/* Primary Conditions Banner */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E3F0E8] dark:border-[#1B352A]">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#4F6B5D] dark:text-[#9DB8A9] mb-2">
                  <span>{weather.location.country}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-data">
                    {weather.location.latitude.toFixed(2)}°N, {weather.location.longitude.toFixed(2)}°E
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{weather.timezone}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-[#163326] dark:text-[#E8F4ED]">
                  {weather.location.name}
                  {weather.location.admin1 ? `, ${weather.location.admin1}` : ''}
                </h3>

                <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-2">
                  <span className="text-5xl sm:text-6xl font-bold font-data tracking-tight text-[#15803D] dark:text-[#84CC16]">
                    {formatTemp(weather.temperatureC, unit)}
                  </span>
                  <div className="space-y-0.5">
                    <p className="text-base font-semibold text-[#163326] dark:text-[#E8F4ED]">
                      {weather.conditionLabel}
                    </p>
                    <p className="text-sm text-[#4F6B5D] dark:text-[#9DB8A9]">
                      Feels like{' '}
                      <span className="font-data font-semibold text-[#163326] dark:text-[#E8F4ED]">
                        {formatTemp(weather.feelsLikeC, unit)}
                      </span>
                      {' · '}Dew point{' '}
                      <span className="font-data font-semibold text-[#163326] dark:text-[#E8F4ED]">
                        {formatTemp(weather.dewPointC, unit)}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-2.5">
                <CopyResultButton text={buildCopyText(weather, unit)} label="Copy Weather Report" />
                <p className="text-xs text-[#4F6B5D] dark:text-[#8AA697] font-data">
                  Observed: {weather.observedAt.replace('T', ' ')} local · Updated:{' '}
                  {new Date(weather.fetchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>

            {/* Complete 10-Metric Telemetry Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
              <MetricCell
                icon={<Droplets className="w-4 h-4 text-[#15803D] dark:text-[#84CC16]" />}
                label="Humidity"
                value={`${weather.humidity}%`}
                sub={`Dew pt ${formatTemp(weather.dewPointC, unit)}`}
              />
              <MetricCell
                icon={<Wind className="w-4 h-4 text-[#15803D] dark:text-[#84CC16]" />}
                label="Wind Speed"
                value={formatWind(weather.windSpeedKmh, unit)}
                sub={`Gusts ${formatWind(weather.windGustsKmh, unit)}`}
              />
              <MetricCell
                icon={<Compass className="w-4 h-4 text-[#15803D] dark:text-[#84CC16]" />}
                label="Wind Direction"
                value={weather.windDirectionCardinal}
                sub={`${weather.windDirectionDeg}° azimuth`}
              />
              <MetricCell
                icon={<Gauge className="w-4 h-4 text-[#15803D] dark:text-[#84CC16]" />}
                label="Pressure"
                value={`${weather.pressureHpa} hPa`}
                sub={weather.pressureHpa >= 1013 ? 'Above standard' : 'Below standard'}
              />
              <MetricCell
                icon={<Sun className="w-4 h-4 text-[#D99B26] dark:text-[#F5C76B]" />}
                label="UV Index"
                value={`${weather.uvIndex}`}
                sub={`${uvMeta?.category ?? ''} · Peak ${weather.uvMaxToday}`}
              />
              <MetricCell
                icon={<Eye className="w-4 h-4 text-[#15803D] dark:text-[#84CC16]" />}
                label="Visibility"
                value={`${weather.visibilityKm} km`}
                sub={`${(weather.visibilityKm * 0.621371).toFixed(1)} miles`}
              />
              <MetricCell
                icon={<Cloud className="w-4 h-4 text-[#15803D] dark:text-[#84CC16]" />}
                label="Cloud Cover"
                value={`${weather.cloudCover}%`}
                sub={weather.cloudCover > 70 ? 'Mostly overcast' : weather.cloudCover > 30 ? 'Partly cloudy' : 'Mostly clear'}
              />
              <MetricCell
                icon={<Sunrise className="w-4 h-4 text-[#D99B26] dark:text-[#F5C76B]" />}
                label="Sunrise"
                value={weather.sunrise ? weather.sunrise.slice(11, 16) : '--:--'}
                sub="Local civil time"
              />
              <MetricCell
                icon={<Sunset className="w-4 h-4 text-[#D99B26] dark:text-[#F5C76B]" />}
                label="Sunset"
                value={weather.sunset ? weather.sunset.slice(11, 16) : '--:--'}
                sub={`Daylight ${(weather.daylightDurationSec / 3600).toFixed(1)} h`}
              />
              <MetricCell
                icon={<Thermometer className="w-4 h-4 text-[#15803D] dark:text-[#84CC16]" />}
                label="Today Range"
                value={
                  weather.daily[0]
                    ? `${formatTemp(weather.daily[0].tempMinC, unit, 0)} / ${formatTemp(weather.daily[0].tempMaxC, unit, 0)}`
                    : '--'
                }
                sub={`Precip ${weather.precipitationMm} mm`}
              />
            </div>

            {/* 12-Hour Temperature Curve */}
            {!compact && weather.hourlyPreview.length > 0 && (
              <div className="pt-4 border-t border-[#E3F0E8] dark:border-[#1B352A]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h4 className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED]">
                    Next 12-Hour Temperature Trajectory ({unit === 'C' ? '°C' : '°F'})
                  </h4>
                  <span className="text-xs text-[#4F6B5D] dark:text-[#8AA697]">
                    Source: {weather.source}
                  </span>
                </div>
                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={weather.hourlyPreview.map((h) => ({
                        ...h,
                        displayTemp: unit === 'F' ? Number(((h.tempC * 9) / 5 + 32).toFixed(1)) : h.tempC,
                      }))}
                      margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="rcbTempFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0284C7" stopOpacity={0.32} />
                          <stop offset="95%" stopColor="#0284C7" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
                      <XAxis dataKey="label" tick={{ fontSize: 11 }} stroke="#6B8778" />
                      <YAxis tick={{ fontSize: 11 }} stroke="#6B8778" unit={`°${unit}`} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0B1712',
                          borderColor: '#214034',
                          borderRadius: '10px',
                          color: '#E8F4ED',
                          fontSize: '12px',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="displayTemp"
                        name={`Temp (°${unit})`}
                        stroke="#15803D"
                        strokeWidth={2.2}
                        fill="url(#rcbTempFill)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function MetricCell({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="p-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#E5F0F0] dark:border-[#1B352A]">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="text-xs font-medium text-[#4F6B5D] dark:text-[#8AA697]">{label}</span>
        {icon}
      </div>
      <p className="text-lg font-bold font-data text-[#163326] dark:text-[#E8F4ED] truncate">{value}</p>
      <p className="text-xs text-[#4F6B5D] dark:text-[#8AA697] mt-0.5 truncate">{sub}</p>
    </div>
  );
}
