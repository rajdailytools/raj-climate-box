import React, { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertTriangle, RotateCcw, Search } from 'lucide-react';
import { LiveWeatherDashboard } from '../../components/LiveWeatherDashboard';
import { CopyResultButton } from '../../components/CopyResultButton';
import {
  DEFAULT_LOCATIONS,
  fetchHistoricalWeather,
  fetchLiveWeather,
  GeoLocation,
  HistoricalWeatherDay,
  LiveWeatherData,
  searchLocations,
} from '../../services/weatherApi';
import { formatTemp, TempUnit } from '../../hooks/useWeather';
import {
  calculateDewPoint,
  calculateHeatIndex,
  calculateHumidityMetrics,
  calculateRainfallVolume,
  calculateWindChill,
  classifyUvIndex,
  convertTemperature,
  TempScale,
} from '../../utils/calculations';

// Shared styled input helpers
const inputCls =
  'w-full h-11 px-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm font-data text-[#163326] dark:text-[#E8F4ED] focus:border-[#15803D] dark:focus:border-[#84CC16] focus:outline-none';
const selectCls =
  'h-11 px-3 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm font-medium text-[#163326] dark:text-[#E8F4ED] focus:border-[#15803D] dark:focus:border-[#84CC16] focus:outline-none';
const primaryBtnCls =
  'h-11 px-5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer';
const resetBtnCls =
  'inline-flex items-center gap-1.5 h-11 px-4 rounded-xl border border-[#D2E7DC] dark:border-[#214034] bg-white dark:bg-[#0B1712] text-sm font-medium text-[#4F6B5D] dark:text-[#9DB8A9] hover:text-[#163326] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer';

// Compact reusable City Search Picker for API-backed Weather Tools
function CityPickerBar({
  location,
  onSelect,
  unit,
  onUnitChange,
}: {
  location: GeoLocation;
  onSelect: (loc: GeoLocation) => void;
  unit?: TempUnit;
  onUnitChange?: (u: TempUnit) => void;
}) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeoLocation[]>([]);
  const [busy, setBusy] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim().length < 2) return;
    setBusy(true);
    try {
      const list = await searchLocations(query.trim());
      setResults(list);
      if (list.length === 1) {
        onSelect(list[0]);
        setQuery('');
        setResults([]);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-2.5">
        <form onSubmit={handleSearch} className="flex flex-1 gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#6B8778] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search city (current: ${location.name}, ${location.country})`}
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm text-[#163326] dark:text-[#E8F4ED] focus:border-[#15803D] focus:outline-none"
            />
          </div>
          <button type="submit" className={primaryBtnCls}>
            {busy ? 'Finding...' : 'Find City'}
          </button>
        </form>

        {unit && onUnitChange && (
          <div className="inline-flex items-center p-1 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] self-start">
            {(['C', 'F'] as TempUnit[]).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => onUnitChange(u)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
                  unit === u ? 'bg-[#15803D] text-white' : 'text-[#4F6B5D] dark:text-[#9DB8A9]'
                }`}
              >
                °{u}
              </button>
            ))}
          </div>
        )}
      </div>

      {results.length > 0 && (
        <div className="rounded-xl border border-[#D2E7DC] dark:border-[#214034] bg-white dark:bg-[#0D2430] divide-y divide-[#E3F0E8] dark:divide-[#1B352A]">
          {results.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                onSelect(r);
                setResults([]);
                setQuery('');
              }}
              className="w-full px-4 py-2.5 text-left text-sm flex justify-between hover:bg-[#F3FAF6] dark:hover:bg-[#133342] cursor-pointer"
            >
              <span className="font-medium text-[#163326] dark:text-[#E8F4ED]">
                {r.name}{r.admin1 ? `, ${r.admin1}` : ''}
              </span>
              <span className="text-xs font-data text-[#4F6B5D] dark:text-[#9DB8A9]">
                {r.country} ({r.latitude.toFixed(2)}°, {r.longitude.toFixed(2)}°)
              </span>
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {DEFAULT_LOCATIONS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onSelect(c)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              location.name === c.name
                ? 'bg-[#15803D]/12 dark:bg-[#84CC16]/15 text-[#15803D] dark:text-[#84CC16] font-semibold'
                : 'bg-[#F3FAF6] dark:bg-[#0B1712] text-[#4F6B5D] dark:text-[#9DB8A9] hover:text-[#163326] dark:hover:text-white'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}

// 1. Live Weather Checker
export function LiveWeatherTool() {
  return <LiveWeatherDashboard />;
}

// 2. 7-Day Weather Forecast
export function SevenDayForecastTool() {
  const [location, setLocation] = useState<GeoLocation>(DEFAULT_LOCATIONS[0]);
  const [unit, setUnit] = useState<TempUnit>('C');
  const [data, setData] = useState<LiveWeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    fetchLiveWeather(location)
      .then((res) => active && setData(res))
      .catch((err) => active && setError(err instanceof Error ? err.message : 'Unable to load 7-day forecast'))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [location]);

  const chartData =
    data?.daily.map((d) => ({
      day: new Date(`${d.date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      max: unit === 'F' ? Number(((d.tempMaxC * 9) / 5 + 32).toFixed(1)) : d.tempMaxC,
      min: unit === 'F' ? Number(((d.tempMinC * 9) / 5 + 32).toFixed(1)) : d.tempMinC,
      rain: d.precipitationSumMm,
    })) ?? [];

  const copySummary = data
    ? `7-Day Forecast for ${data.location.name}, ${data.location.country}:\n` +
      data.daily
        .map(
          (d) =>
            `${d.date}: ${d.conditionLabel}, High ${formatTemp(d.tempMaxC, unit)} / Low ${formatTemp(d.tempMinC, unit)}, Rain ${d.precipitationSumMm} mm (${d.precipitationProbMax}%)`
        )
        .join('\n')
    : '';

  return (
    <div className="space-y-6">
      <CityPickerBar location={location} onSelect={setLocation} unit={unit} onUnitChange={setUnit} />

      {loading && <div className="h-64 rounded-xl bg-[#E3F0E8] dark:bg-[#163644] animate-pulse" />}
      {error && (
        <div role="alert" className="p-4 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50/70 dark:bg-amber-950/30 text-sm flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {data && !loading && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-[#163326] dark:text-[#E8F4ED]">
                7-Day Outlook — {data.location.name}, {data.location.country}
              </h3>
              <p className="text-xs text-[#4F6B5D] dark:text-[#9DB8A9]">
                Live Forecast API · Timezone: {data.timezone} · Updated {new Date(data.fetchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
            <CopyResultButton text={copySummary} label="Copy 7-Day Forecast" />
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="#6B8778" />
                <YAxis yAxisId="temp" tick={{ fontSize: 11 }} stroke="#6B8778" unit={`°${unit}`} />
                <YAxis yAxisId="rain" orientation="right" tick={{ fontSize: 11 }} stroke="#6B8778" unit="mm" />
                <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#E8F4ED', fontSize: 12 }} />
                <Bar yAxisId="rain" dataKey="rain" name="Precipitation (mm)" fill="#84CC16" fillOpacity={0.45} radius={[4, 4, 0, 0]} />
                <Line yAxisId="temp" type="monotone" dataKey="max" name={`High (°${unit})`} stroke="#F5C76B" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line yAxisId="temp" type="monotone" dataKey="min" name={`Low (°${unit})`} stroke="#0284C7" strokeWidth={2.5} dot={{ r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#D2E7DC] dark:border-[#214034] text-xs text-[#4F6B5D] dark:text-[#8AA697]">
                  <th className="py-2.5 pr-4 font-semibold">Date</th>
                  <th className="py-2.5 pr-4 font-semibold">Condition</th>
                  <th className="py-2.5 pr-4 font-semibold text-right">High / Low</th>
                  <th className="py-2.5 pr-4 font-semibold text-right">Rain (Prob)</th>
                  <th className="py-2.5 pr-4 font-semibold text-right">Wind Max</th>
                  <th className="py-2.5 font-semibold text-right">Peak UV</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3F0E8] dark:divide-[#1B352A]">
                {data.daily.map((d) => (
                  <tr key={d.date} className="hover:bg-[#F3FAF6] dark:hover:bg-[#0D2531]">
                    <td className="py-3 pr-4 font-medium font-data whitespace-nowrap">
                      {new Date(`${d.date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </td>
                    <td className="py-3 pr-4 text-[#4F6B5D] dark:text-[#9DB8A9]">{d.conditionLabel}</td>
                    <td className="py-3 pr-4 text-right font-data whitespace-nowrap">
                      <span className="font-semibold text-[#163326] dark:text-[#E8F4ED]">{formatTemp(d.tempMaxC, unit)}</span>
                      <span className="text-[#6B8778]"> / {formatTemp(d.tempMinC, unit)}</span>
                    </td>
                    <td className="py-3 pr-4 text-right font-data whitespace-nowrap">
                      {d.precipitationSumMm} mm ({d.precipitationProbMax}%)
                    </td>
                    <td className="py-3 pr-4 text-right font-data whitespace-nowrap">{d.windSpeedMaxKmh} km/h</td>
                    <td className="py-3 text-right font-data">{d.uvIndexMax}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// 3. Temperature Converter
export function TemperatureConverterTool() {
  const [val, setVal] = useState('25');
  const [scale, setScale] = useState<TempScale>('C');
  const [computed, setComputed] = useState(() => convertTemperature(25, 'C'));

  const handleCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const num = parseFloat(val);
    if (!Number.isNaN(num)) setComputed(convertTemperature(num, scale));
  };

  const handleReset = () => {
    setVal('25');
    setScale('C');
    setComputed(convertTemperature(25, 'C'));
  };

  const belowAbsoluteZero = computed.K < 0;
  const copyText = `Temperature Conversion: ${computed.C.toFixed(2)} °C = ${computed.F.toFixed(2)} °F = ${computed.K.toFixed(2)} K = ${computed.R.toFixed(2)} °R`;

  return (
    <div className="space-y-6">
      <form onSubmit={handleCalculate} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
        <div className="sm:col-span-5">
          <label htmlFor="temp-input" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">
            Temperature Value
          </label>
          <input
            id="temp-input"
            type="number"
            step="any"
            value={val}
            onChange={(e) => {
              setVal(e.target.value);
              const n = parseFloat(e.target.value);
              if (!Number.isNaN(n)) setComputed(convertTemperature(n, scale));
            }}
            className={inputCls}
          />
        </div>
        <div className="sm:col-span-4">
          <label htmlFor="temp-unit" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">
            Input Scale
          </label>
          <select
            id="temp-unit"
            value={scale}
            onChange={(e) => {
              const next = e.target.value as TempScale;
              setScale(next);
              const n = parseFloat(val);
              if (!Number.isNaN(n)) setComputed(convertTemperature(n, next));
            }}
            className={`w-full ${selectCls}`}
          >
            <option value="C">Celsius (°C)</option>
            <option value="F">Fahrenheit (°F)</option>
            <option value="K">Kelvin (K)</option>
            <option value="R">Rankine (°R)</option>
          </select>
        </div>
        <div className="sm:col-span-3 flex gap-2">
          <button type="submit" className={`flex-1 ${primaryBtnCls}`}>Calculate</button>
          <button type="button" onClick={handleReset} className={resetBtnCls} aria-label="Reset">
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </form>

      {belowAbsoluteZero && (
        <div role="alert" className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-700 text-xs text-amber-800 dark:text-amber-300">
          Warning: The entered value is below absolute zero (−273.15 °C / 0 K), which is physically unattainable in classical thermodynamics.
        </div>
      )}

      <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-[#4F6B5D] dark:text-[#8AA697]">Converted Results (Exact SI Formula)</span>
          <CopyResultButton text={copyText} />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { label: 'Celsius', value: `${computed.C.toFixed(2)} °C` },
            { label: 'Fahrenheit', value: `${computed.F.toFixed(2)} °F` },
            { label: 'Kelvin', value: `${computed.K.toFixed(2)} K` },
            { label: 'Rankine', value: `${computed.R.toFixed(2)} °R` },
          ].map((item) => (
            <div key={item.label} className="p-4 rounded-xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034]">
              <p className="text-xs text-[#4F6B5D] dark:text-[#8AA697]">{item.label}</p>
              <p className="text-2xl font-bold font-data text-[#15803D] dark:text-[#84CC16] mt-1">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 4. Humidity Calculator
export function HumidityCalculatorTool() {
  const [unit, setUnit] = useState<'C' | 'F'>('C');
  const [temp, setTemp] = useState('26');
  const [dew, setDew] = useState('18');
  const [result, setResult] = useState(() => calculateHumidityMetrics(26, 18));

  const compute = (tStr: string, dStr: string, u: 'C' | 'F') => {
    const t = parseFloat(tStr);
    const d = parseFloat(dStr);
    if (Number.isNaN(t) || Number.isNaN(d)) return;
    const tC = u === 'F' ? ((t - 32) * 5) / 9 : t;
    const dC = u === 'F' ? ((d - 32) * 5) / 9 : d;
    setResult(calculateHumidityMetrics(tC, dC));
  };

  const handleReset = () => {
    setUnit('C');
    setTemp('26');
    setDew('18');
    setResult(calculateHumidityMetrics(26, 18));
  };

  const copyText = `Humidity Analysis: RH ${result.relativeHumidity.toFixed(1)}%, Absolute Humidity ${result.absoluteHumidityGm3.toFixed(2)} g/m³, Actual Vapor Pressure ${result.actualVaporPressureHpa.toFixed(2)} hPa, VPD ${result.vaporPressureDeficitKpa.toFixed(2)} kPa`;

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          compute(temp, dew, unit);
        }}
        className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end"
      >
        <div className="sm:col-span-3">
          <label htmlFor="hum-unit" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Unit</label>
          <select id="hum-unit" value={unit} onChange={(e) => { const u = e.target.value as 'C' | 'F'; setUnit(u); compute(temp, dew, u); }} className={`w-full ${selectCls}`}>
            <option value="C">Celsius (°C)</option>
            <option value="F">Fahrenheit (°F)</option>
          </select>
        </div>
        <div className="sm:col-span-3">
          <label htmlFor="hum-temp" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Air Temp (°{unit})</label>
          <input id="hum-temp" type="number" step="0.1" value={temp} onChange={(e) => { setTemp(e.target.value); compute(e.target.value, dew, unit); }} className={inputCls} />
        </div>
        <div className="sm:col-span-3">
          <label htmlFor="hum-dew" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Dew Point (°{unit})</label>
          <input id="hum-dew" type="number" step="0.1" value={dew} onChange={(e) => { setDew(e.target.value); compute(temp, e.target.value, unit); }} className={inputCls} />
        </div>
        <div className="sm:col-span-3 flex gap-2">
          <button type="submit" className={`flex-1 ${primaryBtnCls}`}>Calculate</button>
          <button type="button" onClick={handleReset} className={resetBtnCls} aria-label="Reset"><RotateCcw className="w-4 h-4" /></button>
        </div>
      </form>

      <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#4F6B5D] dark:text-[#8AA697]">Atmospheric Moisture Output</span>
          <CopyResultButton text={copyText} />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <ResultTile label="Relative Humidity" value={`${result.relativeHumidity.toFixed(1)}%`} />
          <ResultTile label="Absolute Humidity" value={`${result.absoluteHumidityGm3.toFixed(2)} g/m³`} />
          <ResultTile label="Vapor Pressure (e_a / e_s)" value={`${result.actualVaporPressureHpa.toFixed(1)} / ${result.saturationVaporPressureHpa.toFixed(1)} hPa`} />
          <ResultTile label="Vapor Pressure Deficit" value={`${result.vaporPressureDeficitKpa.toFixed(2)} kPa`} />
        </div>
      </div>
    </div>
  );
}

// 5. Heat Index Calculator
export function HeatIndexCalculatorTool() {
  const [unit, setUnit] = useState<'C' | 'F'>('C');
  const [temp, setTemp] = useState('34');
  const [rh, setRh] = useState('65');
  const [res, setRes] = useState(() => calculateHeatIndex(34, 65));

  const run = (tStr: string, rStr: string, u: 'C' | 'F') => {
    const t = parseFloat(tStr);
    const r = parseFloat(rStr);
    if (Number.isNaN(t) || Number.isNaN(r)) return;
    const tC = u === 'F' ? ((t - 32) * 5) / 9 : t;
    setRes(calculateHeatIndex(tC, r));
  };

  const reset = () => {
    setUnit('C');
    setTemp('34');
    setRh('65');
    setRes(calculateHeatIndex(34, 65));
  };

  const copyText = `NOAA Heat Index: ${res.heatIndexC.toFixed(1)} °C (${res.heatIndexF.toFixed(1)} °F) — Risk Level: ${res.riskLevel}. ${res.guidance}`;

  return (
    <div className="space-y-6">
      <form onSubmit={(e) => { e.preventDefault(); run(temp, rh, unit); }} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
        <div className="sm:col-span-3">
          <label htmlFor="hi-unit" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Unit</label>
          <select id="hi-unit" value={unit} onChange={(e) => { const u = e.target.value as 'C' | 'F'; setUnit(u); run(temp, rh, u); }} className={`w-full ${selectCls}`}>
            <option value="C">Celsius (°C)</option>
            <option value="F">Fahrenheit (°F)</option>
          </select>
        </div>
        <div className="sm:col-span-3">
          <label htmlFor="hi-temp" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Air Temp (°{unit})</label>
          <input id="hi-temp" type="number" step="0.1" value={temp} onChange={(e) => { setTemp(e.target.value); run(e.target.value, rh, unit); }} className={inputCls} />
        </div>
        <div className="sm:col-span-3">
          <label htmlFor="hi-rh" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Relative Humidity (%)</label>
          <input id="hi-rh" type="number" min="0" max="100" value={rh} onChange={(e) => { setRh(e.target.value); run(temp, e.target.value, unit); }} className={inputCls} />
        </div>
        <div className="sm:col-span-3 flex gap-2">
          <button type="submit" className={`flex-1 ${primaryBtnCls}`}>Calculate</button>
          <button type="button" onClick={reset} className={resetBtnCls} aria-label="Reset"><RotateCcw className="w-4 h-4" /></button>
        </div>
      </form>

      <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#4F6B5D] dark:text-[#8AA697]">NOAA Shaded Heat Index Result</span>
          <CopyResultButton text={copyText} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <ResultTile label="Heat Index (°C)" value={`${res.heatIndexC.toFixed(1)} °C`} />
          <ResultTile label="Heat Index (°F)" value={`${res.heatIndexF.toFixed(1)} °F`} />
          <ResultTile label="NOAA Caution Level" value={res.riskLevel} />
        </div>
        <p className="text-sm text-[#163326] dark:text-[#D4E6EA]">{res.guidance}</p>
        {!res.validRange && (
          <p className="text-xs text-[#4F6B5D] dark:text-[#9DB8A9]">
            Note: Full Rothfusz regression applies above 26.7 °C (80 °F) and 40% RH; Steadman baseline formula applied below that threshold.
          </p>
        )}
      </div>
    </div>
  );
}

// 6. Wind Chill Calculator
export function WindChillCalculatorTool() {
  const [system, setSystem] = useState<'metric' | 'imperial'>('metric');
  const [temp, setTemp] = useState('-10');
  const [wind, setWind] = useState('30');
  const [res, setRes] = useState(() => calculateWindChill(-10, 30));

  const run = (tStr: string, wStr: string, sys: 'metric' | 'imperial') => {
    const t = parseFloat(tStr);
    const w = parseFloat(wStr);
    if (Number.isNaN(t) || Number.isNaN(w)) return;
    const tC = sys === 'imperial' ? ((t - 32) * 5) / 9 : t;
    const wKmh = sys === 'imperial' ? w * 1.60934 : w;
    setRes(calculateWindChill(tC, wKmh));
  };

  const reset = () => {
    setSystem('metric');
    setTemp('-10');
    setWind('30');
    setRes(calculateWindChill(-10, 30));
  };

  const copyText = `Wind Chill: ${res.windChillC.toFixed(1)} °C (${res.windChillF.toFixed(1)} °F) — ${res.frostbiteRisk}`;

  return (
    <div className="space-y-6">
      <form onSubmit={(e) => { e.preventDefault(); run(temp, wind, system); }} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
        <div className="sm:col-span-3">
          <label htmlFor="wc-sys" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Units</label>
          <select id="wc-sys" value={system} onChange={(e) => { const s = e.target.value as 'metric' | 'imperial'; setSystem(s); run(temp, wind, s); }} className={`w-full ${selectCls}`}>
            <option value="metric">°C & km/h</option>
            <option value="imperial">°F & mph</option>
          </select>
        </div>
        <div className="sm:col-span-3">
          <label htmlFor="wc-temp" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">
            Air Temp ({system === 'metric' ? '°C' : '°F'})
          </label>
          <input id="wc-temp" type="number" step="0.1" value={temp} onChange={(e) => { setTemp(e.target.value); run(e.target.value, wind, system); }} className={inputCls} />
        </div>
        <div className="sm:col-span-3">
          <label htmlFor="wc-wind" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">
            Wind Speed ({system === 'metric' ? 'km/h' : 'mph'})
          </label>
          <input id="wc-wind" type="number" min="0" step="0.5" value={wind} onChange={(e) => { setWind(e.target.value); run(temp, e.target.value, system); }} className={inputCls} />
        </div>
        <div className="sm:col-span-3 flex gap-2">
          <button type="submit" className={`flex-1 ${primaryBtnCls}`}>Calculate</button>
          <button type="button" onClick={reset} className={resetBtnCls} aria-label="Reset"><RotateCcw className="w-4 h-4" /></button>
        </div>
      </form>

      <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#4F6B5D] dark:text-[#8AA697]">NWS / Environment Canada Wind Chill</span>
          <CopyResultButton text={copyText} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <ResultTile label="Wind Chill (°C)" value={`${res.windChillC.toFixed(1)} °C`} />
          <ResultTile label="Wind Chill (°F)" value={`${res.windChillF.toFixed(1)} °F`} />
        </div>
        <p className="text-sm font-medium text-[#163326] dark:text-[#D4E6EA]">{res.frostbiteRisk}</p>
        {!res.validRange && (
          <p className="text-xs text-[#4F6B5D] dark:text-[#9DB8A9]">
            Wind chill is only defined when air temperature is ≤ 10 °C (50 °F) and wind speed is ≥ 4.8 km/h (3 mph). Ambient temperature is returned outside this domain.
          </p>
        )}
      </div>
    </div>
  );
}

// 7. Dew Point Calculator
export function DewPointCalculatorTool() {
  const [unit, setUnit] = useState<'C' | 'F'>('C');
  const [temp, setTemp] = useState('30');
  const [rh, setRh] = useState('70');
  const [res, setRes] = useState(() => calculateDewPoint(30, 70));

  const run = (tStr: string, rStr: string, u: 'C' | 'F') => {
    const t = parseFloat(tStr);
    const r = parseFloat(rStr);
    if (Number.isNaN(t) || Number.isNaN(r)) return;
    const tC = u === 'F' ? ((t - 32) * 5) / 9 : t;
    setRes(calculateDewPoint(tC, r));
  };

  const reset = () => {
    setUnit('C');
    setTemp('30');
    setRh('70');
    setRes(calculateDewPoint(30, 70));
  };

  const copyText = `Dew Point: ${res.dewPointC.toFixed(1)} °C (${res.dewPointF.toFixed(1)} °F) | Spread: ${res.spreadC.toFixed(1)} °C | Comfort: ${res.comfort}`;

  return (
    <div className="space-y-6">
      <form onSubmit={(e) => { e.preventDefault(); run(temp, rh, unit); }} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
        <div className="sm:col-span-3">
          <label htmlFor="dp-unit" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Unit</label>
          <select id="dp-unit" value={unit} onChange={(e) => { const u = e.target.value as 'C' | 'F'; setUnit(u); run(temp, rh, u); }} className={`w-full ${selectCls}`}>
            <option value="C">Celsius (°C)</option>
            <option value="F">Fahrenheit (°F)</option>
          </select>
        </div>
        <div className="sm:col-span-3">
          <label htmlFor="dp-temp" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Air Temp (°{unit})</label>
          <input id="dp-temp" type="number" step="0.1" value={temp} onChange={(e) => { setTemp(e.target.value); run(e.target.value, rh, unit); }} className={inputCls} />
        </div>
        <div className="sm:col-span-3">
          <label htmlFor="dp-rh" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Relative Humidity (%)</label>
          <input id="dp-rh" type="number" min="1" max="100" value={rh} onChange={(e) => { setRh(e.target.value); run(temp, e.target.value, unit); }} className={inputCls} />
        </div>
        <div className="sm:col-span-3 flex gap-2">
          <button type="submit" className={`flex-1 ${primaryBtnCls}`}>Calculate</button>
          <button type="button" onClick={reset} className={resetBtnCls} aria-label="Reset"><RotateCcw className="w-4 h-4" /></button>
        </div>
      </form>

      <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#4F6B5D] dark:text-[#8AA697]">Magnus-Tetens Condensation Output</span>
          <CopyResultButton text={copyText} />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <ResultTile label="Dew Point (°C)" value={`${res.dewPointC.toFixed(1)} °C`} />
          <ResultTile label="Dew Point (°F)" value={`${res.dewPointF.toFixed(1)} °F`} />
          <ResultTile label="Temp–Dew Spread" value={`${res.spreadC.toFixed(1)} °C`} />
          <ResultTile label="Comfort Rating" value={res.comfort} />
        </div>
      </div>
    </div>
  );
}

// 8. UV Index Checker
export function UvIndexCheckerTool() {
  const [mode, setMode] = useState<'live' | 'manual'>('live');
  const [location, setLocation] = useState<GeoLocation>(DEFAULT_LOCATIONS[0]);
  const [weather, setWeather] = useState<LiveWeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [manualUv, setManualUv] = useState(7.5);

  useEffect(() => {
    if (mode !== 'live') return;
    let active = true;
    setLoading(true);
    setError(null);
    fetchLiveWeather(location)
      .then((res) => active && setWeather(res))
      .catch((e) => active && setError(e instanceof Error ? e.message : 'Unable to fetch live UV index'))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [location, mode]);

  const activeUv = mode === 'live' ? weather?.uvIndex ?? 0 : manualUv;
  const info = classifyUvIndex(activeUv);
  const copyText =
    mode === 'live' && weather
      ? `UV Index in ${weather.location.name}: ${weather.uvIndex} (${info.category}), Today Peak: ${weather.uvMaxToday}. Guidance: ${info.guidance}`
      : `UV Index Evaluation: ${manualUv.toFixed(1)} (${info.category}). ${info.spf}. ${info.guidance}`;

  return (
    <div className="space-y-6">
      <div className="inline-flex p-1 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034]">
        <button
          type="button"
          onClick={() => setMode('live')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
            mode === 'live' ? 'bg-[#15803D] text-white' : 'text-[#4F6B5D] dark:text-[#9DB8A9]'
          }`}
        >
          Live City UV
        </button>
        <button
          type="button"
          onClick={() => setMode('manual')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
            mode === 'manual' ? 'bg-[#15803D] text-white' : 'text-[#4F6B5D] dark:text-[#9DB8A9]'
          }`}
        >
          Manual UV Evaluator
        </button>
      </div>

      {mode === 'live' ? (
        <CityPickerBar location={location} onSelect={setLocation} />
      ) : (
        <div className="max-w-md space-y-2">
          <label htmlFor="manual-uv" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9]">
            Evaluate UV Index Reading: <span className="font-data text-[#15803D] dark:text-[#84CC16]">{manualUv.toFixed(1)}</span>
          </label>
          <input
            id="manual-uv"
            type="range"
            min="0"
            max="14"
            step="0.5"
            value={manualUv}
            onChange={(e) => setManualUv(parseFloat(e.target.value))}
            className="w-full accent-[#15803D]"
          />
        </div>
      )}

      {mode === 'live' && loading && <div className="h-48 rounded-xl bg-[#E3F0E8] dark:bg-[#163644] animate-pulse" />}
      {mode === 'live' && error && <div role="alert" className="p-4 rounded-xl border border-amber-300 bg-amber-50/70 dark:bg-amber-950/30 text-sm">{error}</div>}

      {(mode === 'manual' || (weather && !loading)) && (
        <div className="space-y-5">
          <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#4F6B5D] dark:text-[#8AA697]">
                {mode === 'live' && weather ? `Live UV Forecast — ${weather.location.name}` : 'WHO Solar UV Classification'}
              </span>
              <CopyResultButton text={copyText} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <ResultTile label="Current UV Index" value={activeUv.toFixed(1)} />
              <ResultTile label="WHO Risk Category" value={info.category} />
              <ResultTile label="Peak Today / Burn Window" value={mode === 'live' && weather ? `Peak ${weather.uvMaxToday}` : info.burnWindowMinutes} />
            </div>
            <div className="text-sm text-[#163326] dark:text-[#D4E6EA] space-y-1">
              <p><strong>Protection:</strong> {info.spf}</p>
              <p className="text-[#4F6B5D] dark:text-[#9DB8A9]">{info.guidance}</p>
            </div>
          </div>

          {mode === 'live' && weather && (
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weather.hourlyPreview} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} stroke="#6B8778" />
                  <YAxis tick={{ fontSize: 11 }} stroke="#6B8778" />
                  <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#E8F4ED', fontSize: 12 }} />
                  <Bar dataKey="uvIndex" name="UV Index" fill="#F5C76B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// 9. Rainfall Calculator
export function RainfallCalculatorTool() {
  const [depth, setDepth] = useState('25');
  const [depthUnit, setDepthUnit] = useState<'mm' | 'in'>('mm');
  const [area, setArea] = useState('120');
  const [areaUnit, setAreaUnit] = useState<'m2' | 'ft2'>('m2');
  const [coeff, setCoeff] = useState('0.90');

  const depthMm = (parseFloat(depth) || 0) * (depthUnit === 'in' ? 25.4 : 1);
  const areaM2 = (parseFloat(area) || 0) * (areaUnit === 'ft2' ? 0.092903 : 1);
  const res = calculateRainfallVolume(depthMm, areaM2, parseFloat(coeff) || 0.85);

  const reset = () => {
    setDepth('25');
    setDepthUnit('mm');
    setArea('120');
    setAreaUnit('m2');
    setCoeff('0.90');
  };

  const copyText = `Rainfall Catchment Yield: ${res.collectibleLiters.toFixed(0)} L (${res.usGallons.toFixed(1)} US gal / ${res.cubicMeters.toFixed(2)} m³) collectible from ${depthMm.toFixed(1)} mm rain over ${areaM2.toFixed(1)} m².`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        <div>
          <label htmlFor="rain-depth" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Rainfall Depth</label>
          <div className="flex gap-2">
            <input id="rain-depth" type="number" min="0" step="0.5" value={depth} onChange={(e) => setDepth(e.target.value)} className={inputCls} />
            <select aria-label="Depth unit" value={depthUnit} onChange={(e) => setDepthUnit(e.target.value as 'mm' | 'in')} className={selectCls}>
              <option value="mm">mm</option>
              <option value="in">in</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="rain-area" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Catchment Area</label>
          <div className="flex gap-2">
            <input id="rain-area" type="number" min="0" step="1" value={area} onChange={(e) => setArea(e.target.value)} className={inputCls} />
            <select aria-label="Area unit" value={areaUnit} onChange={(e) => setAreaUnit(e.target.value as 'm2' | 'ft2')} className={selectCls}>
              <option value="m2">m²</option>
              <option value="ft2">ft²</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="rain-coeff" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Surface Runoff Efficiency</label>
          <select id="rain-coeff" value={coeff} onChange={(e) => setCoeff(e.target.value)} className={`w-full ${selectCls}`}>
            <option value="0.90">Metal / Sloped Roof (0.90)</option>
            <option value="0.80">Concrete / Tile Roof (0.80)</option>
            <option value="0.65">Flat Gravel Roof (0.65)</option>
            <option value="0.30">Urban Lawn / Soil (0.30)</option>
            <option value="1.00">Gross Volume / No Loss (1.00)</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={reset} className={`w-full justify-center ${resetBtnCls}`}>
            <RotateCcw className="w-4 h-4" />
            <span>Reset Defaults</span>
          </button>
        </div>
      </div>

      <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#4F6B5D] dark:text-[#8AA697]">Harvestable Rainwater Volume</span>
          <CopyResultButton text={copyText} />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <ResultTile label="Collectible Liters" value={`${Math.round(res.collectibleLiters).toLocaleString()} L`} />
          <ResultTile label="US Gallons" value={`${res.usGallons.toFixed(1)} gal`} />
          <ResultTile label="Cubic Meters" value={`${res.cubicMeters.toFixed(2)} m³`} />
          <ResultTile label="Water Mass (Gross)" value={`${Math.round(res.weightKg).toLocaleString()} kg`} />
        </div>
      </div>
    </div>
  );
}

// 10. Weather History Explorer
export function WeatherHistoryTool() {
  const [location, setLocation] = useState<GeoLocation>(DEFAULT_LOCATIONS[0]);
  const [startDate, setStartDate] = useState('2025-07-01');
  const [endDate, setEndDate] = useState('2025-07-31');
  const [days, setDays] = useState<HistoricalWeatherDay[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadArchive = async (loc = location, s = startDate, e = endDate) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchHistoricalWeather(loc.latitude, loc.longitude, s, e);
      setDays(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch historical archive');
      setDays([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadArchive(location, startDate, endDate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  const totalRain = days.reduce((acc, d) => acc + d.precipitationMm, 0);
  const avgMean = days.length ? days.reduce((acc, d) => acc + d.tempMeanC, 0) / days.length : 0;
  const peakHigh = days.length ? Math.max(...days.map((d) => d.tempMaxC)) : 0;
  const lowestLow = days.length ? Math.min(...days.map((d) => d.tempMinC)) : 0;

  const copyText = days.length
    ? `Historical Weather Archive — ${location.name} (${startDate} to ${endDate}): Mean ${avgMean.toFixed(1)} °C, Peak High ${peakHigh.toFixed(1)} °C, Lowest Low ${lowestLow.toFixed(1)} °C, Total Rain ${totalRain.toFixed(1)} mm. Source: Open-Meteo ERA5 Reanalysis.`
    : '';

  return (
    <div className="space-y-6">
      <CityPickerBar location={location} onSelect={setLocation} />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          loadArchive(location, startDate, endDate);
        }}
        className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end"
      >
        <div className="sm:col-span-4">
          <label htmlFor="hist-start" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Start Date (Past)</label>
          <input id="hist-start" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className={inputCls} />
        </div>
        <div className="sm:col-span-4">
          <label htmlFor="hist-end" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">End Date (Past)</label>
          <input id="hist-end" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className={inputCls} />
        </div>
        <div className="sm:col-span-4 flex gap-2">
          <button type="submit" className={`flex-1 ${primaryBtnCls}`}>
            {loading ? 'Loading...' : 'Load Historical Archive'}
          </button>
        </div>
      </form>

      {error && (
        <div role="alert" className="p-4 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50/70 dark:bg-amber-950/30 text-sm">
          {error}
        </div>
      )}

      {days.length > 0 && !loading && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#4F6B5D] dark:text-[#8AA697]">
              Historical ERA5 Reanalysis · {days.length} archived days for {location.name}
            </span>
            <CopyResultButton text={copyText} label="Copy Period Summary" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <ResultTile label="Period Mean Temp" value={`${avgMean.toFixed(1)} °C`} />
            <ResultTile label="Highest Max Temp" value={`${peakHigh.toFixed(1)} °C`} />
            <ResultTile label="Lowest Min Temp" value={`${lowestLow.toFixed(1)} °C`} />
            <ResultTile label="Cumulative Rain" value={`${totalRain.toFixed(1)} mm`} />
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={days} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="#6B8778" minTickGap={24} />
                <YAxis tick={{ fontSize: 11 }} stroke="#6B8778" unit="°C" />
                <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#E8F4ED', fontSize: 12 }} />
                <Line type="monotone" dataKey="tempMaxC" name="Daily High (°C)" stroke="#F5C76B" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="tempMeanC" name="Daily Mean (°C)" stroke="#15803D" strokeWidth={2.2} dot={false} />
                <Line type="monotone" dataKey="tempMinC" name="Daily Low (°C)" stroke="#84CC16" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}

export function ResultTile({
  label,
  value,
  note,
  accent,
}: {
  label: string;
  value: string;
  note?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`p-4 rounded-xl border ${
        accent
          ? 'bg-[#EAF5EE] dark:bg-[#163125] border-[#15803D]/40 dark:border-[#84CC16]/40'
          : 'bg-white dark:bg-[#12261E] border-[#D2E7DC] dark:border-[#214034]'
      }`}
    >
      <p className="text-xs text-[#4F6B5D] dark:text-[#8AA697]">{label}</p>
      <p className="text-xl sm:text-2xl font-bold font-data text-[#15803D] dark:text-[#84CC16] mt-1">{value}</p>
      {note && <p className="text-[11px] text-[#5A7567] dark:text-[#9DB8A9] mt-1 leading-snug">{note}</p>}
    </div>
  );
}
