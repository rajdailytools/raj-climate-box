import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CopyResultButton } from '../../components/CopyResultButton';
import {
  CITY_CLIMATE_NORMALS,
  CLIMATE_DATA_CITATIONS,
  IPCC_SEA_LEVEL_PROJECTIONS,
  MONTH_LABELS,
  NASA_GISTEMP_SERIES,
  NOAA_CO2_SERIES,
  SEA_LEVEL_SERIES,
} from '../../services/climateData';
import { ResultTile } from './WeatherTools';

const selectCls =
  'w-full h-11 px-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm font-medium text-[#163326] dark:text-[#E8F4ED] focus:border-[#15803D] dark:focus:border-[#84CC16] focus:outline-none';

// 11. Climate Comparison Tool
export function ClimateComparisonTool() {
  const [cityAId, setCityAId] = useState('new-delhi');
  const [cityBId, setCityBId] = useState('london');
  const [metric, setMetric] = useState<'temp' | 'rain'>('temp');

  const cityA = CITY_CLIMATE_NORMALS.find((c) => c.id === cityAId) ?? CITY_CLIMATE_NORMALS[0];
  const cityB = CITY_CLIMATE_NORMALS.find((c) => c.id === cityBId) ?? CITY_CLIMATE_NORMALS[2];

  const monthlyData = MONTH_LABELS.map((month, idx) => ({
    month,
    tempA: cityA.monthlyTempC[idx],
    tempB: cityB.monthlyTempC[idx],
    rainA: cityA.monthlyRainMm[idx],
    rainB: cityB.monthlyRainMm[idx],
  }));

  const tempDelta = cityA.annualTempC - cityB.annualTempC;
  const rainDelta = cityA.annualRainMm - cityB.annualRainMm;

  const copyText = `WMO Climate Comparison: ${cityA.city} (${cityA.annualTempC} °C, ${cityA.annualRainMm} mm/yr, ${cityA.koppen}) vs ${cityB.city} (${cityB.annualTempC} °C, ${cityB.annualRainMm} mm/yr, ${cityB.koppen}). Temp delta: ${tempDelta >= 0 ? '+' : ''}${tempDelta.toFixed(1)} °C.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        <div>
          <label htmlFor="cmp-a" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">City A (Reference)</label>
          <select id="cmp-a" value={cityAId} onChange={(e) => setCityAId(e.target.value)} className={selectCls}>
            {CITY_CLIMATE_NORMALS.map((c) => (
              <option key={c.id} value={c.id}>{c.city}, {c.country}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="cmp-b" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">City B (Comparison)</label>
          <select id="cmp-b" value={cityBId} onChange={(e) => setCityBId(e.target.value)} className={selectCls}>
            {CITY_CLIMATE_NORMALS.map((c) => (
              <option key={c.id} value={c.id}>{c.city}, {c.country}</option>
            ))}
          </select>
        </div>
        <div>
          <span className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Chart Metric</span>
          <div className="grid grid-cols-2 p-1 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034]">
            <button
              type="button"
              onClick={() => setMetric('temp')}
              className={`py-2 text-xs font-semibold rounded-lg cursor-pointer ${metric === 'temp' ? 'bg-[#15803D] text-white' : 'text-[#4F6B5D] dark:text-[#9DB8A9]'}`}
            >
              Temperature
            </button>
            <button
              type="button"
              onClick={() => setMetric('rain')}
              className={`py-2 text-xs font-semibold rounded-lg cursor-pointer ${metric === 'rain' ? 'bg-[#15803D] text-white' : 'text-[#4F6B5D] dark:text-[#9DB8A9]'}`}
            >
              Rainfall
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[cityA, cityB].map((c, idx) => (
          <div key={c.id + idx} className="p-4 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034]">
            <div className="flex items-center justify-between gap-2 mb-1">
              <h4 className="font-bold text-[#163326] dark:text-[#E8F4ED]">{c.city}, {c.country}</h4>
              <span className="text-xs font-data text-[#15803D] dark:text-[#84CC16]">{c.latitude.toFixed(1)}° lat</span>
            </div>
            <p className="text-xs text-[#4F6B5D] dark:text-[#9DB8A9] mb-3">{c.koppen}</p>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div><span className="text-[#6B8778] block">Annual Mean</span><strong className="font-data text-sm">{c.annualTempC} °C</strong></div>
              <div><span className="text-[#6B8778] block">Annual Rain</span><strong className="font-data text-sm">{c.annualRainMm} mm</strong></div>
              <div><span className="text-[#6B8778] block">Sunshine</span><strong className="font-data text-sm">{c.annualSunHours} h/yr</strong></div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs text-[#4F6B5D] dark:text-[#9DB8A9]">
            Delta ({cityA.city} − {cityB.city}):{' '}
            <strong className="font-data text-[#163326] dark:text-[#E8F4ED]">{tempDelta >= 0 ? '+' : ''}{tempDelta.toFixed(1)} °C</strong> ·{' '}
            <strong className="font-data text-[#163326] dark:text-[#E8F4ED]">{rainDelta >= 0 ? '+' : ''}{rainDelta} mm/yr</strong>
          </div>
          <CopyResultButton text={copyText} />
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {metric === 'temp' ? (
              <LineChart data={monthlyData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#6B8778" />
                <YAxis tick={{ fontSize: 11 }} stroke="#6B8778" unit="°C" />
                <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#E8F4ED', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="tempA" name={`${cityA.city} (°C)`} stroke="#15803D" strokeWidth={2.5} />
                <Line type="monotone" dataKey="tempB" name={`${cityB.city} (°C)`} stroke="#F5C76B" strokeWidth={2.5} />
              </LineChart>
            ) : (
              <BarChart data={monthlyData} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#6B8778" />
                <YAxis tick={{ fontSize: 11 }} stroke="#6B8778" unit="mm" />
                <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#E8F4ED', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="rainA" name={`${cityA.city} (mm)`} fill="#0284C7" radius={[4, 4, 0, 0]} />
                <Bar dataKey="rainB" name={`${cityB.city} (mm)`} fill="#F5C76B" radius={[4, 4, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-[#4F6B5D] dark:text-[#8AA697]">
          {CLIMATE_DATA_CITATIONS.normals.type} · {CLIMATE_DATA_CITATIONS.normals.source}
        </p>
      </div>
    </div>
  );
}

// 12. Global Temperature Tracker
export function GlobalTemperatureTrackerTool() {
  const [era, setEra] = useState<'all' | '1950' | '1980'>('all');
  const [baseline, setBaseline] = useState<'1951-1980' | 'preindustrial'>('1951-1980');

  const offset = baseline === 'preindustrial' ? 0.25 : 0;

  const filtered = useMemo(() => {
    const minYear = era === '1980' ? 1980 : era === '1950' ? 1950 : 1880;
    return NASA_GISTEMP_SERIES.filter((p) => p.year >= minYear).map((p) => ({
      year: p.year,
      anomaly: Number((p.anomalyC + offset).toFixed(2)),
      smoothed: Number((p.smoothedC + offset).toFixed(2)),
    }));
  }, [era, offset]);

  const first = filtered[0];
  const last = filtered[filtered.length - 1];
  const netDelta = last.anomaly - first.anomaly;
  const decades = (last.year - first.year) / 10;
  const ratePerDecade = decades > 0 ? netDelta / decades : 0;

  const copyText = `NASA GISTEMP Global Temperature (${first.year}–${last.year}, baseline ${baseline}): Latest (${last.year}) ${last.anomaly >= 0 ? '+' : ''}${last.anomaly.toFixed(2)} °C | Net Change: +${netDelta.toFixed(2)} °C | Avg Trend: +${ratePerDecade.toFixed(2)} °C/decade.`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'Full Record (1880–2024)' },
            { id: '1950', label: 'Post-1950' },
            { id: '1980', label: 'Modern Era (1980–2024)' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setEra(opt.id as 'all' | '1950' | '1980')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                era === opt.id
                  ? 'bg-[#15803D] text-white'
                  : 'bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-[#4F6B5D] dark:text-[#9DB8A9]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <select
          aria-label="Reference baseline"
          value={baseline}
          onChange={(e) => setBaseline(e.target.value as '1951-1980' | 'preindustrial')}
          className="h-10 px-3 rounded-lg bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-xs font-semibold text-[#163326] dark:text-[#E8F4ED]"
        >
          <option value="1951-1980">NASA 1951–1980 Baseline</option>
          <option value="preindustrial">Approx. Pre-Industrial (+0.25 °C offset)</option>
        </select>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <ResultTile label={`Latest (${last.year})`} value={`${last.anomaly >= 0 ? '+' : ''}${last.anomaly.toFixed(2)} °C`} />
        <ResultTile label="Net Shift in Window" value={`${netDelta >= 0 ? '+' : ''}${netDelta.toFixed(2)} °C`} />
        <ResultTile label="Avg Warming Pace" value={`+${ratePerDecade.toFixed(2)} °C / dec`} />
        <ResultTile label="Warmest Year on Record" value="2024" />
      </div>

      <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#4F6B5D] dark:text-[#8AA697]">
            {CLIMATE_DATA_CITATIONS.temperature.type} · {CLIMATE_DATA_CITATIONS.temperature.source}
          </span>
          <CopyResultButton text={copyText} />
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={filtered} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
              <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#6B8778" />
              <YAxis tick={{ fontSize: 11 }} stroke="#6B8778" unit="°C" />
              <ReferenceLine y={0} stroke="#6B8778" strokeDasharray="3 3" />
              <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#E8F4ED', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="anomaly" name="Annual Anomaly (°C)" fill="#0284C7" fillOpacity={0.45} radius={[3, 3, 0, 0]} />
              <Line type="monotone" dataKey="smoothed" name="Smoothed Trend (°C)" stroke="#F5C76B" strokeWidth={2.6} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

// 13. Climate Change Explorer
export function ClimateChangeExplorerTool() {
  const [scenarioPpm, setScenarioPpm] = useState(425);
  const [view, setView] = useState<'co2' | 'ch4'>('co2');

  // IPCC logarithmic CO2 radiative forcing: ΔF = 5.35 * ln(C / 280)
  const forcingWm2 = 5.35 * Math.log(scenarioPpm / 280);
  // Equilibrium climate sensitivity central IPCC AR6 estimate: ~3.0 °C per doubling (~3.7 W/m²)
  const ecsEstimateC = (forcingWm2 / 3.7) * 3.0;

  const copyText = `Climate Change Indicators (NOAA 2024): CO₂ 424.6 ppm, CH₄ 1931 ppb. Scenario at ${scenarioPpm} ppm CO₂ → Direct radiative forcing +${forcingWm2.toFixed(2)} W/m² (illustrative equilibrium warming ~${ecsEstimateC.toFixed(2)} °C for CO₂ alone).`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034]">
          <button
            type="button"
            onClick={() => setView('co2')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer ${view === 'co2' ? 'bg-[#15803D] text-white' : 'text-[#4F6B5D] dark:text-[#9DB8A9]'}`}
          >
            Atmospheric CO₂ (ppm)
          </button>
          <button
            type="button"
            onClick={() => setView('ch4')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer ${view === 'ch4' ? 'bg-[#15803D] text-white' : 'text-[#4F6B5D] dark:text-[#9DB8A9]'}`}
          >
            Atmospheric Methane CH₄ (ppb)
          </button>
        </div>
        <CopyResultButton text={copyText} />
      </div>

      <div className="h-72 w-full p-4 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={NOAA_CO2_SERIES} margin={{ top: 10, right: 12, left: -6, bottom: 0 }}>
            <defs>
              <linearGradient id="rcbGasFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#15803D" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#15803D" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#6B8778" />
            <YAxis domain={['auto', 'auto']} tick={{ fontSize: 11 }} stroke="#6B8778" unit={view === 'co2' ? ' ppm' : ' ppb'} />
            <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#E8F4ED', fontSize: 12 }} />
            <Area
              type="monotone"
              dataKey={view === 'co2' ? 'ppm' : 'methanePpb'}
              name={view === 'co2' ? 'CO₂ (ppm)' : 'Methane CH₄ (ppb)'}
              stroke="#15803D"
              strokeWidth={2.5}
              fill="url(#rcbGasFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Interactive Radiative Forcing Sandbox */}
      <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="co2-slider" className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED]">
            Interactive CO₂ Radiative Forcing Model: <span className="font-data text-[#15803D] dark:text-[#84CC16]">{scenarioPpm} ppm</span>
          </label>
          <span className="text-xs text-[#4F6B5D] dark:text-[#8AA697]">Pre-industrial baseline: 280 ppm</span>
        </div>
        <input
          id="co2-slider"
          type="range"
          min="280"
          max="700"
          step="5"
          value={scenarioPpm}
          onChange={(e) => setScenarioPpm(Number(e.target.value))}
          className="w-full accent-[#15803D]"
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <ResultTile label="CO₂ Ratio vs 280 ppm" value={`${(scenarioPpm / 280).toFixed(2)}×`} />
          <ResultTile label="Direct Radiative Forcing (ΔF)" value={`+${forcingWm2.toFixed(2)} W/m²`} />
          <ResultTile label="Illustrative ECS (CO₂ only)" value={`+${ecsEstimateC.toFixed(2)} °C`} />
        </div>
        <p className="text-xs text-[#4F6B5D] dark:text-[#8AA697]">
          Historical series: {CLIMATE_DATA_CITATIONS.co2.source}. Radiative forcing calculator illustrates the Myhre/IPCC logarithmic CO₂ equation and excludes non-CO₂ aerosols and short-lived gases.
        </p>
      </div>
    </div>
  );
}

// 14. Sea Level Rise Explorer
export function SeaLevelRiseExplorerTool() {
  const [tab, setTab] = useState<'observed' | 'projected'>('observed');
  const [scenario, setScenario] = useState<'ssp119Meters' | 'ssp245Meters' | 'ssp585Meters'>('ssp245Meters');
  const [targetYear, setTargetYear] = useState(2100);

  const selectedProj =
    IPCC_SEA_LEVEL_PROJECTIONS.find((p) => p.year === targetYear) ??
    IPCC_SEA_LEVEL_PROJECTIONS[IPCC_SEA_LEVEL_PROJECTIONS.length - 1];
  const projectedMeters = selectedProj[scenario];

  const scenarioLabels = {
    ssp119Meters: 'SSP1-1.9 (Very Low Emissions)',
    ssp245Meters: 'SSP2-4.5 (Intermediate Emissions)',
    ssp585Meters: 'SSP5-8.5 (High Emissions)',
  };

  const copyText = `Sea Level Rise Summary: Observed 1900–2024 global rise +254 mm (+25.4 cm, current pace ~4.6 mm/yr). IPCC AR6 ${scenarioLabels[scenario]} median projection by ${targetYear}: +${projectedMeters.toFixed(2)} m (+${Math.round(projectedMeters * 100)} cm).`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034]">
          <button
            type="button"
            onClick={() => setTab('observed')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer ${tab === 'observed' ? 'bg-[#15803D] text-white' : 'text-[#4F6B5D] dark:text-[#9DB8A9]'}`}
          >
            Observed History (1900–2024)
          </button>
          <button
            type="button"
            onClick={() => setTab('projected')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer ${tab === 'projected' ? 'bg-[#15803D] text-white' : 'text-[#4F6B5D] dark:text-[#9DB8A9]'}`}
          >
            IPCC AR6 Projections (2020–2100)
          </button>
        </div>
        <CopyResultButton text={copyText} />
      </div>

      <div className="h-72 w-full p-4 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034]">
        <ResponsiveContainer width="100%" height="100%">
          {tab === 'observed' ? (
            <AreaChart data={SEA_LEVEL_SERIES} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="rcbSeaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0284C7" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#0284C7" stopOpacity={0.03} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
              <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#6B8778" />
              <YAxis tick={{ fontSize: 11 }} stroke="#6B8778" unit=" mm" />
              <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#E8F4ED', fontSize: 12 }} />
              <Area type="monotone" dataKey="gmslMm" name="Global Mean Sea Level (+mm vs 1900)" stroke="#15803D" strokeWidth={2.5} fill="url(#rcbSeaFill)" />
            </AreaChart>
          ) : (
            <LineChart data={IPCC_SEA_LEVEL_PROJECTIONS} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
              <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#6B8778" />
              <YAxis tick={{ fontSize: 11 }} stroke="#6B8778" unit=" m" />
              <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#E8F4ED', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="ssp119Meters" name="SSP1-1.9 Low (m)" stroke="#84CC16" strokeWidth={2.4} />
              <Line type="monotone" dataKey="ssp245Meters" name="SSP2-4.5 Mid (m)" stroke="#0284C7" strokeWidth={2.4} />
              <Line type="monotone" dataKey="ssp585Meters" name="SSP5-8.5 High (m)" stroke="#F5C76B" strokeWidth={2.4} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="sl-scen" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">IPCC AR6 Pathway</label>
            <select id="sl-scen" value={scenario} onChange={(e) => setScenario(e.target.value as 'ssp119Meters' | 'ssp245Meters' | 'ssp585Meters')} className={selectCls}>
              <option value="ssp119Meters">SSP1-1.9 — Very Low Emissions</option>
              <option value="ssp245Meters">SSP2-4.5 — Intermediate Emissions</option>
              <option value="ssp585Meters">SSP5-8.5 — High Emissions</option>
            </select>
          </div>
          <div>
            <label htmlFor="sl-year" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Target Projection Year</label>
            <select id="sl-year" value={targetYear} onChange={(e) => setTargetYear(Number(e.target.value))} className={selectCls}>
              {IPCC_SEA_LEVEL_PROJECTIONS.map((p) => (
                <option key={p.year} value={p.year}>{p.year}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <ResultTile label="Observed Rise (1900–2024)" value="+25.4 cm" />
          <ResultTile label={`Projected Median (${targetYear})`} value={`+${projectedMeters.toFixed(2)} m`} />
          <ResultTile label="In Centimeters / Feet" value={`+${Math.round(projectedMeters * 100)} cm (${(projectedMeters * 3.28084).toFixed(2)} ft)`} />
        </div>
      </div>
    </div>
  );
}

// 15. Climate Data Visualizer
export function ClimateDataVisualizerTool() {
  const [preset, setPreset] = useState<'temp' | 'co2' | 'sea' | 'delhi' | 'custom'>('temp');
  const [chartType, setChartType] = useState<'line' | 'area' | 'bar'>('area');
  const [customCsv, setCustomCsv] = useState(
    'Jan, 14.3\nFeb, 17.3\nMar, 22.8\nApr, 29.1\nMay, 33.4\nJun, 33.8\nJul, 31.1\nAug, 30.0\nSep, 29.3\nOct, 26.2\nNov, 20.6\nDec, 15.6'
  );

  const series = useMemo(() => {
    if (preset === 'temp') {
      return {
        title: 'NASA GISTEMP Global Temperature Anomaly (°C)',
        unit: '°C',
        rows: NASA_GISTEMP_SERIES.map((d) => ({ label: String(d.year), value: d.anomalyC })),
      };
    }
    if (preset === 'co2') {
      return {
        title: 'NOAA Mauna Loa Atmospheric CO₂ (ppm)',
        unit: 'ppm',
        rows: NOAA_CO2_SERIES.map((d) => ({ label: String(d.year), value: d.ppm })),
      };
    }
    if (preset === 'sea') {
      return {
        title: 'CSIRO / NASA Global Mean Sea Level Anomaly (mm)',
        unit: 'mm',
        rows: SEA_LEVEL_SERIES.map((d) => ({ label: String(d.year), value: d.gmslMm })),
      };
    }
    if (preset === 'delhi') {
      const delhi = CITY_CLIMATE_NORMALS[0];
      return {
        title: 'WMO New Delhi Monthly Normal Rainfall (mm)',
        unit: 'mm',
        rows: MONTH_LABELS.map((m, idx) => ({ label: m, value: delhi.monthlyRainMm[idx] })),
      };
    }
    const parsed = customCsv
      .split('\n')
      .map((line) => line.split(','))
      .filter((parts) => parts.length >= 2 && !Number.isNaN(parseFloat(parts[1])))
      .map((parts) => ({ label: parts[0].trim(), value: parseFloat(parts[1].trim()) }));
    return {
      title: 'Custom Environmental Data Series',
      unit: '',
      rows: parsed.length ? parsed : [{ label: 'Sample', value: 0 }],
    };
  }, [preset, customCsv]);

  const values = series.rows.map((r) => r.value);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const meanVal = values.reduce((a, b) => a + b, 0) / values.length;
  const netDelta = values[values.length - 1] - values[0];

  const copyText = `${series.title}: Points=${values.length}, Min=${minVal.toFixed(2)}, Max=${maxVal.toFixed(2)}, Mean=${meanVal.toFixed(2)}, Net Δ=${netDelta >= 0 ? '+' : ''}${netDelta.toFixed(2)} ${series.unit}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="viz-preset" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Dataset Source</label>
          <select id="viz-preset" value={preset} onChange={(e) => setPreset(e.target.value as typeof preset)} className={selectCls}>
            <option value="temp">NASA Global Temperature Anomaly (1880–2024)</option>
            <option value="co2">NOAA Mauna Loa CO₂ (1960–2024)</option>
            <option value="sea">Global Mean Sea Level (1900–2024)</option>
            <option value="delhi">WMO New Delhi Monthly Rainfall (mm)</option>
            <option value="custom">Custom CSV Series (Label, Value)</option>
          </select>
        </div>
        <div>
          <span className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Chart Geometry</span>
          <div className="grid grid-cols-3 p-1 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034]">
            {(['area', 'line', 'bar'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setChartType(t)}
                className={`py-2 text-xs font-semibold rounded-lg capitalize cursor-pointer ${chartType === t ? 'bg-[#15803D] text-white' : 'text-[#4F6B5D] dark:text-[#9DB8A9]'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {preset === 'custom' && (
        <div>
          <label htmlFor="viz-csv" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">
            Paste Label, Value pairs (one per line)
          </label>
          <textarea
            id="viz-csv"
            rows={4}
            value={customCsv}
            onChange={(e) => setCustomCsv(e.target.value)}
            className="w-full p-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-xs font-data text-[#163326] dark:text-[#E8F4ED]"
          />
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <ResultTile label="Minimum" value={`${minVal.toFixed(2)} ${series.unit}`} />
        <ResultTile label="Maximum" value={`${maxVal.toFixed(2)} ${series.unit}`} />
        <ResultTile label="Arithmetic Mean" value={`${meanVal.toFixed(2)} ${series.unit}`} />
        <ResultTile label="Start-to-End Δ" value={`${netDelta >= 0 ? '+' : ''}${netDelta.toFixed(2)} ${series.unit}`} />
      </div>

      <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED]">{series.title}</h4>
          <CopyResultButton text={copyText} label="Copy Summary Stats" />
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'bar' ? (
              <BarChart data={series.rows} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} stroke="#6B8778" />
                <YAxis tick={{ fontSize: 11 }} stroke="#6B8778" />
                <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#E8F4ED', fontSize: 12 }} />
                <Bar dataKey="value" name={series.unit || 'Value'} fill="#0284C7" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : chartType === 'line' ? (
              <LineChart data={series.rows} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} stroke="#6B8778" />
                <YAxis tick={{ fontSize: 11 }} stroke="#6B8778" />
                <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#E8F4ED', fontSize: 12 }} />
                <Line type="monotone" dataKey="value" name={series.unit || 'Value'} stroke="#15803D" strokeWidth={2.5} dot={{ r: 2.5 }} />
              </LineChart>
            ) : (
              <AreaChart data={series.rows} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="rcbVizFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0284C7" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#0284C7" stopOpacity={0.03} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} stroke="#6B8778" />
                <YAxis tick={{ fontSize: 11 }} stroke="#6B8778" />
                <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#E8F4ED', fontSize: 12 }} />
                <Area type="monotone" dataKey="value" name={series.unit || 'Value'} stroke="#15803D" strokeWidth={2.5} fill="url(#rcbVizFill)" />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
