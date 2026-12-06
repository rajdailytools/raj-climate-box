import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { RotateCcw } from 'lucide-react';
import { CopyResultButton } from '../../components/CopyResultButton';
import {
  calculateSolarTimes,
  convertPressure,
  convertTemperature,
  convertWindSpeed,
  PressureUnit,
  TempScale,
  WindUnit,
} from '../../utils/calculations';
import { MONTH_LABELS } from '../../services/climateData';
import { ResultTile } from './WeatherTools';

const inputCls =
  'w-full h-11 px-3.5 rounded-xl bg-[#F4FAFA] dark:bg-[#091D27] border border-[#DFEBEB] dark:border-[#1E3F4F] text-sm font-data text-[#172C35] dark:text-[#EAF5F6] focus:border-[#087F8C] dark:focus:border-[#65C7A5] focus:outline-none';
const selectCls =
  'w-full h-11 px-3 rounded-xl bg-[#F4FAFA] dark:bg-[#091D27] border border-[#DFEBEB] dark:border-[#1E3F4F] text-sm font-medium text-[#172C35] dark:text-[#EAF5F6] focus:border-[#087F8C] dark:focus:border-[#65C7A5] focus:outline-none';
const resetBtnCls =
  'inline-flex items-center gap-1.5 h-11 px-4 rounded-xl border border-[#DFEBEB] dark:border-[#1E3F4F] bg-white dark:bg-[#091D27] text-xs font-semibold text-[#556B73] dark:text-[#9BB5BF] hover:text-[#172C35] dark:hover:text-white cursor-pointer';

const SOLAR_PRESETS = [
  { name: 'New Delhi, IN', lat: 28.61, lon: 77.21, tz: 5.5 },
  { name: 'London, UK', lat: 51.51, lon: -0.13, tz: 0 },
  { name: 'New York, US', lat: 40.71, lon: -74.01, tz: -5 },
  { name: 'Tokyo, JP', lat: 35.68, lon: 139.65, tz: 9 },
  { name: 'Reykjavik, IS', lat: 64.15, lon: -21.94, tz: 0 },
  { name: 'Sydney, AU', lat: -33.87, lon: 151.21, tz: 10 },
];

// 21. Wind Speed Converter
export function WindSpeedConverterTool() {
  const [val, setVal] = useState('25');
  const [unit, setUnit] = useState<WindUnit>('kt');
  const res = convertWindSpeed(parseFloat(val) || 0, unit);

  const copyText = `Wind Speed Conversion: ${res.kmh.toFixed(2)} km/h = ${res.ms.toFixed(2)} m/s = ${res.mph.toFixed(2)} mph = ${res.kt.toFixed(2)} kt = ${res.fts.toFixed(2)} ft/s (Beaufort Force ${res.beaufortNumber} — ${res.beaufortLabel}).`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
        <div className="sm:col-span-5">
          <label htmlFor="ws-val" className="block text-xs font-semibold text-[#556B73] dark:text-[#9BB5BF] mb-1.5">Wind Speed Value</label>
          <input id="ws-val" type="number" min="0" step="any" value={val} onChange={(e) => setVal(e.target.value)} className={inputCls} />
        </div>
        <div className="sm:col-span-4">
          <label htmlFor="ws-unit" className="block text-xs font-semibold text-[#556B73] dark:text-[#9BB5BF] mb-1.5">Input Unit</label>
          <select id="ws-unit" value={unit} onChange={(e) => setUnit(e.target.value as WindUnit)} className={selectCls}>
            <option value="kmh">Kilometers per hour (km/h)</option>
            <option value="ms">Meters per second (m/s)</option>
            <option value="mph">Miles per hour (mph)</option>
            <option value="kt">Knots (kt)</option>
            <option value="fts">Feet per second (ft/s)</option>
          </select>
        </div>
        <div className="sm:col-span-3 flex gap-2">
          <button type="button" onClick={() => { setVal('25'); setUnit('kt'); }} className={`w-full justify-center ${resetBtnCls}`}>
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      <div className="p-5 rounded-xl bg-[#F4FAFA] dark:bg-[#091D27] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#556B73] dark:text-[#8DA9B3]">
            Beaufort Wind Force: <strong className="text-[#087F8C] dark:text-[#65C7A5]">Force {res.beaufortNumber} — {res.beaufortLabel}</strong>
          </span>
          <CopyResultButton text={copyText} />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          <ResultTile label="km/h" value={res.kmh.toFixed(2)} />
          <ResultTile label="m/s" value={res.ms.toFixed(2)} />
          <ResultTile label="mph" value={res.mph.toFixed(2)} />
          <ResultTile label="knots" value={res.kt.toFixed(2)} />
          <ResultTile label="ft/s" value={res.fts.toFixed(2)} />
        </div>
      </div>
    </div>
  );
}

// 22. Atmospheric Pressure Converter
export function PressureConverterTool() {
  const [val, setVal] = useState('1013.25');
  const [unit, setUnit] = useState<PressureUnit>('hpa');
  const res = convertPressure(Math.max(0.01, parseFloat(val) || 0), unit);

  const synopticNote =
    res.hpa > 1022
      ? 'High-pressure ridge — typically settled, drier, and calmer conditions.'
      : res.hpa < 1004
      ? 'Low-pressure trough — often associated with fronts, cloudiness, wind, or rain.'
      : 'Near standard sea-level atmospheric pressure (1013.25 hPa).';

  const copyText = `Pressure Conversion: ${res.hpa.toFixed(2)} hPa/mbar = ${res.kpa.toFixed(3)} kPa = ${res.atm.toFixed(4)} atm = ${res.inhg.toFixed(3)} inHg = ${res.mmhg.toFixed(2)} mmHg = ${res.psi.toFixed(3)} psi (ISA pressure altitude ≈ ${Math.round(res.pressureAltitudeM)} m).`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
        <div className="sm:col-span-5">
          <label htmlFor="pr-val" className="block text-xs font-semibold text-[#556B73] dark:text-[#9BB5BF] mb-1.5">Barometric Pressure</label>
          <input id="pr-val" type="number" min="0" step="any" value={val} onChange={(e) => setVal(e.target.value)} className={inputCls} />
        </div>
        <div className="sm:col-span-4">
          <label htmlFor="pr-unit" className="block text-xs font-semibold text-[#556B73] dark:text-[#9BB5BF] mb-1.5">Input Unit</label>
          <select id="pr-unit" value={unit} onChange={(e) => setUnit(e.target.value as PressureUnit)} className={selectCls}>
            <option value="hpa">Hectopascals / Millibars (hPa / mbar)</option>
            <option value="inhg">Inches of Mercury (inHg)</option>
            <option value="atm">Standard Atmospheres (atm)</option>
            <option value="kpa">Kilopascals (kPa)</option>
            <option value="bar">Bar (bar)</option>
            <option value="mmhg">Millimeters of Mercury (mmHg / Torr)</option>
            <option value="psi">Pounds per sq. inch (psi)</option>
          </select>
        </div>
        <div className="sm:col-span-3">
          <button type="button" onClick={() => { setVal('1013.25'); setUnit('hpa'); }} className={`w-full justify-center ${resetBtnCls}`}>
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      <div className="p-5 rounded-xl bg-[#F4FAFA] dark:bg-[#091D27] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#556B73] dark:text-[#8DA9B3]">{synopticNote}</span>
          <CopyResultButton text={copyText} />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <ResultTile label="hPa / mbar" value={res.hpa.toFixed(2)} />
          <ResultTile label="inHg" value={res.inhg.toFixed(3)} />
          <ResultTile label="atm" value={res.atm.toFixed(4)} />
          <ResultTile label="kPa" value={res.kpa.toFixed(3)} />
          <ResultTile label="bar" value={res.bar.toFixed(4)} />
          <ResultTile label="mmHg / Torr" value={res.mmhg.toFixed(2)} />
          <ResultTile label="psi" value={res.psi.toFixed(3)} />
          <ResultTile label="ISA Altitude Est." value={`${Math.round(res.pressureAltitudeM)} m`} />
        </div>
      </div>
    </div>
  );
}

// 23. Sunrise and Sunset Calculator
export function SunriseSunsetCalculatorTool() {
  const [lat, setLat] = useState(28.61);
  const [lon, setLon] = useState(77.21);
  const [tz, setTz] = useState(5.5);
  const [date, setDate] = useState('2026-06-21');

  const res = calculateSolarTimes(lat, lon, date, tz);

  const copyText = `Solar Ephemeris (${lat.toFixed(2)}°, ${lon.toFixed(2)}°, UTC${tz >= 0 ? '+' : ''}${tz} on ${date}): Sunrise ${res.sunriseFormatted}, Solar Noon ${res.solarNoonFormatted}, Sunset ${res.sunsetFormatted}, Daylight ${res.daylightFormatted}, Peak Solar Elevation ${res.maxSolarElevationDeg.toFixed(1)}°.`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {SOLAR_PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => { setLat(p.lat); setLon(p.lon); setTz(p.tz); }}
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F4FAFA] dark:bg-[#091D27] border border-[#DFEBEB] dark:border-[#1E3F4F] text-[#556B73] dark:text-[#9BB5BF] hover:border-[#087F8C] hover:text-[#087F8C] dark:hover:text-[#65C7A5] cursor-pointer"
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="ss-lat" className="block text-xs font-semibold text-[#556B73] dark:text-[#9BB5BF] mb-1.5">Latitude (°)</label>
          <input id="ss-lat" type="number" step="0.01" min="-89.9" max="89.9" value={lat} onChange={(e) => setLat(Number(e.target.value) || 0)} className={inputCls} />
        </div>
        <div>
          <label htmlFor="ss-lon" className="block text-xs font-semibold text-[#556B73] dark:text-[#9BB5BF] mb-1.5">Longitude (°)</label>
          <input id="ss-lon" type="number" step="0.01" min="-180" max="180" value={lon} onChange={(e) => setLon(Number(e.target.value) || 0)} className={inputCls} />
        </div>
        <div>
          <label htmlFor="ss-tz" className="block text-xs font-semibold text-[#556B73] dark:text-[#9BB5BF] mb-1.5">UTC Offset (hrs)</label>
          <input id="ss-tz" type="number" step="0.5" min="-12" max="14" value={tz} onChange={(e) => setTz(Number(e.target.value) || 0)} className={inputCls} />
        </div>
        <div>
          <label htmlFor="ss-date" className="block text-xs font-semibold text-[#556B73] dark:text-[#9BB5BF] mb-1.5">Calendar Date</label>
          <input id="ss-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} />
        </div>
      </div>

      <div className="p-5 rounded-xl bg-[#F4FAFA] dark:bg-[#091D27] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#556B73] dark:text-[#8DA9B3]">
            NOAA Astronomical Ephemeris · Solar Declination {res.declinationDeg.toFixed(2)}°
          </span>
          <CopyResultButton text={copyText} />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          <ResultTile label="Sunrise" value={res.sunriseFormatted} />
          <ResultTile label="Solar Noon" value={res.solarNoonFormatted} />
          <ResultTile label="Sunset" value={res.sunsetFormatted} />
          <ResultTile label="Daylight" value={res.daylightFormatted} />
          <ResultTile label="Max Elevation" value={`${res.maxSolarElevationDeg.toFixed(1)}°`} />
        </div>
      </div>
    </div>
  );
}

// 24. Daylight Hours Calculator
export function DaylightHoursCalculatorTool() {
  const [lat, setLat] = useState(51.51);
  const [date, setDate] = useState('2026-06-21');

  const selected = calculateSolarTimes(lat, 0, date, 0);
  const juneSolstice = calculateSolarTimes(lat, 0, '2026-06-21', 0);
  const decSolstice = calculateSolarTimes(lat, 0, '2026-12-21', 0);

  const annualCurve = useMemo(() => {
    return MONTH_LABELS.map((month, idx) => {
      const mStr = String(idx + 1).padStart(2, '0');
      const d = calculateSolarTimes(lat, 0, `2026-${mStr}-21`, 0);
      return {
        month,
        hours: Number(d.daylightHours.toFixed(2)),
      };
    });
  }, [lat]);

  const swing = Math.abs(juneSolstice.daylightHours - decSolstice.daylightHours);
  const copyText = `Daylight Hours at Latitude ${lat.toFixed(2)}° on ${date}: ${selected.daylightFormatted} (${((selected.daylightHours / 24) * 100).toFixed(1)}% of day). Annual seasonal swing between June and December solstices: ${swing.toFixed(2)} hours.`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {[
          { label: 'Equator (0°)', val: 0 },
          { label: 'New Delhi (28.6° N)', val: 28.61 },
          { label: 'London (51.5° N)', val: 51.51 },
          { label: 'Reykjavik (64.2° N)', val: 64.15 },
          { label: 'Sydney (33.9° S)', val: -33.87 },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setLat(p.val)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F4FAFA] dark:bg-[#091D27] border border-[#DFEBEB] dark:border-[#1E3F4F] text-[#556B73] dark:text-[#9BB5BF] hover:border-[#087F8C] cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="dl-lat" className="block text-xs font-semibold text-[#556B73] dark:text-[#9BB5BF] mb-1.5">Latitude (−89° to +89°)</label>
          <input id="dl-lat" type="number" step="0.1" min="-89" max="89" value={lat} onChange={(e) => setLat(Number(e.target.value) || 0)} className={inputCls} />
        </div>
        <div>
          <label htmlFor="dl-date" className="block text-xs font-semibold text-[#556B73] dark:text-[#9BB5BF] mb-1.5">Target Date</label>
          <input id="dl-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} />
        </div>
      </div>

      <div className="p-5 rounded-xl bg-[#F4FAFA] dark:bg-[#091D27] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#556B73] dark:text-[#8DA9B3]">Seasonal Photoperiod Analysis</span>
          <CopyResultButton text={copyText} />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <ResultTile label="Selected Day Length" value={selected.daylightFormatted} />
          <ResultTile label="June 21 Solstice" value={juneSolstice.daylightFormatted} />
          <ResultTile label="Dec 21 Solstice" value={decSolstice.daylightFormatted} />
          <ResultTile label="Annual Swing" value={`${swing.toFixed(1)} hrs`} />
        </div>

        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={annualCurve} margin={{ top: 8, right: 12, left: -14, bottom: 0 }}>
              <defs>
                <linearGradient id="rcbDaylightFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F5C76B" stopOpacity={0.42} />
                  <stop offset="95%" stopColor="#F5C76B" stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#71838A" />
              <YAxis domain={[0, 24]} tick={{ fontSize: 11 }} stroke="#71838A" unit="h" />
              <Tooltip contentStyle={{ backgroundColor: '#091D27', borderColor: '#1E3F4F', borderRadius: 10, color: '#EAF5F6', fontSize: 12 }} />
              <Area type="monotone" dataKey="hours" name="Daylight (hours)" stroke="#D99B26" strokeWidth={2.4} fill="url(#rcbDaylightFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

// 25. Weather Unit Converter (All-in-One)
type UnitDomain = 'temperature' | 'wind' | 'pressure' | 'precipitation' | 'visibility' | 'irradiance';

export function WeatherUnitConverterTool() {
  const [domain, setDomain] = useState<UnitDomain>('precipitation');
  const [value, setValue] = useState('25');
  const [unit, setUnit] = useState('mm');

  const handleDomainSwitch = (next: UnitDomain) => {
    setDomain(next);
    const defaults: Record<UnitDomain, { v: string; u: string }> = {
      temperature: { v: '22', u: 'C' },
      wind: { v: '20', u: 'kmh' },
      pressure: { v: '1013.25', u: 'hpa' },
      precipitation: { v: '25', u: 'mm' },
      visibility: { v: '10', u: 'km' },
      irradiance: { v: '500', u: 'wm2' },
    };
    setValue(defaults[next].v);
    setUnit(defaults[next].u);
  };

  const num = parseFloat(value) || 0;

  const outputs = useMemo(() => {
    if (domain === 'temperature') {
      const r = convertTemperature(num, unit as TempScale);
      return [
        { label: 'Celsius (°C)', val: r.C.toFixed(2) },
        { label: 'Fahrenheit (°F)', val: r.F.toFixed(2) },
        { label: 'Kelvin (K)', val: r.K.toFixed(2) },
        { label: 'Rankine (°R)', val: r.R.toFixed(2) },
      ];
    }
    if (domain === 'wind') {
      const r = convertWindSpeed(num, unit as WindUnit);
      return [
        { label: 'km/h', val: r.kmh.toFixed(2) },
        { label: 'm/s', val: r.ms.toFixed(2) },
        { label: 'mph', val: r.mph.toFixed(2) },
        { label: 'knots', val: r.kt.toFixed(2) },
      ];
    }
    if (domain === 'pressure') {
      const r = convertPressure(Math.max(0.01, num), unit as PressureUnit);
      return [
        { label: 'hPa / mbar', val: r.hpa.toFixed(2) },
        { label: 'inHg', val: r.inhg.toFixed(3) },
        { label: 'atm', val: r.atm.toFixed(4) },
        { label: 'kPa', val: r.kpa.toFixed(3) },
      ];
    }
    if (domain === 'precipitation') {
      const mm = unit === 'in' ? num * 25.4 : unit === 'cm' ? num * 10 : num;
      return [
        { label: 'Millimeters (mm)', val: mm.toFixed(2) },
        { label: 'Centimeters (cm)', val: (mm / 10).toFixed(3) },
        { label: 'Inches (in)', val: (mm / 25.4).toFixed(3) },
        { label: 'Liters per m²', val: mm.toFixed(2) },
      ];
    }
    if (domain === 'visibility') {
      const km = unit === 'mi' ? num * 1.609344 : unit === 'nm' ? num * 1.852 : unit === 'm' ? num / 1000 : num;
      return [
        { label: 'Kilometers (km)', val: km.toFixed(2) },
        { label: 'Meters (m)', val: (km * 1000).toFixed(0) },
        { label: 'Statute Miles (mi)', val: (km / 1.609344).toFixed(2) },
        { label: 'Nautical Miles (NM)', val: (km / 1.852).toFixed(2) },
      ];
    }
    // irradiance
    const wm2 = unit === 'kwm2' ? num * 1000 : unit === 'mjm2h' ? (num * 1e6) / 3600 : num;
    return [
      { label: 'W/m²', val: wm2.toFixed(1) },
      { label: 'kW/m²', val: (wm2 / 1000).toFixed(4) },
      { label: 'MJ/m² per hour', val: ((wm2 * 3600) / 1e6).toFixed(3) },
      { label: 'kWh/m² (over 1 hr)', val: (wm2 / 1000).toFixed(4) },
    ];
  }, [domain, num, unit]);

  const unitOptions: Record<UnitDomain, Array<{ id: string; label: string }>> = {
    temperature: [{ id: 'C', label: '°C' }, { id: 'F', label: '°F' }, { id: 'K', label: 'K' }, { id: 'R', label: '°R' }],
    wind: [{ id: 'kmh', label: 'km/h' }, { id: 'ms', label: 'm/s' }, { id: 'mph', label: 'mph' }, { id: 'kt', label: 'knots' }],
    pressure: [{ id: 'hpa', label: 'hPa / mbar' }, { id: 'inhg', label: 'inHg' }, { id: 'atm', label: 'atm' }, { id: 'kpa', label: 'kPa' }],
    precipitation: [{ id: 'mm', label: 'mm' }, { id: 'in', label: 'inches' }, { id: 'cm', label: 'cm' }],
    visibility: [{ id: 'km', label: 'km' }, { id: 'm', label: 'meters' }, { id: 'mi', label: 'statute miles' }, { id: 'nm', label: 'nautical miles' }],
    irradiance: [{ id: 'wm2', label: 'W/m²' }, { id: 'kwm2', label: 'kW/m²' }, { id: 'mjm2h', label: 'MJ/m²·h' }],
  };

  const copyText = `Weather Unit Conversion (${domain}): ` + outputs.map((o) => `${o.label}: ${o.val}`).join(' | ');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['precipitation', 'Precipitation'],
            ['temperature', 'Temperature'],
            ['wind', 'Wind Speed'],
            ['pressure', 'Pressure'],
            ['visibility', 'Visibility'],
            ['irradiance', 'Solar Irradiance'],
          ] as Array<[UnitDomain, string]>
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => handleDomainSwitch(id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              domain === id
                ? 'bg-[#087F8C] text-white'
                : 'bg-[#F4FAFA] dark:bg-[#091D27] border border-[#DFEBEB] dark:border-[#1E3F4F] text-[#556B73] dark:text-[#9BB5BF]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="wu-val" className="block text-xs font-semibold text-[#556B73] dark:text-[#9BB5BF] mb-1.5">Input Value</label>
          <input id="wu-val" type="number" step="any" value={value} onChange={(e) => setValue(e.target.value)} className={inputCls} />
        </div>
        <div>
          <label htmlFor="wu-unit" className="block text-xs font-semibold text-[#556B73] dark:text-[#9BB5BF] mb-1.5">Input Unit</label>
          <select id="wu-unit" value={unit} onChange={(e) => setUnit(e.target.value)} className={selectCls}>
            {unitOptions[domain].map((opt) => (
              <option key={opt.id} value={opt.id}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="p-5 rounded-xl bg-[#F4FAFA] dark:bg-[#091D27] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#556B73] dark:text-[#8DA9B3] capitalize">{domain} Equivalents</span>
          <CopyResultButton text={copyText} />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {outputs.map((o) => (
            <ResultTile key={o.label} label={o.label} value={o.val} />
          ))}
        </div>
      </div>
    </div>
  );
}
