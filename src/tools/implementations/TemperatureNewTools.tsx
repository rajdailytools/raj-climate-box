import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { CopyResultButton } from '../../components/CopyResultButton';
import {
  calculateAbsoluteHumidity,
  calculateTempDifference,
  cToF,
  fToC,
} from '../../utils/extendedCalculations';
import { ResultTile } from './WeatherTools';

const inputCls =
  'w-full h-11 px-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm font-data text-[#163326] dark:text-[#EBF5EF] focus:border-[#15803D] dark:focus:border-[#84CC16] focus:outline-none';
const selectCls =
  'w-full h-11 px-3 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm font-medium text-[#163326] dark:text-[#EBF5EF] focus:border-[#15803D] dark:focus:border-[#84CC16] focus:outline-none';
const resetBtnCls =
  'inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl border border-[#D2E7DC] dark:border-[#214034] bg-white dark:bg-[#0B1712] text-xs font-semibold text-[#4A6B5C] dark:text-[#95B3A4] hover:text-[#163326] dark:hover:text-white cursor-pointer';
const labelCls = 'block text-xs font-semibold text-[#4A6B5C] dark:text-[#95B3A4] mb-1.5';

// 1. Celsius to Fahrenheit Converter
export function CelsiusToFahrenheitTool() {
  const [celsius, setCelsius] = useState<string>('25');
  const num = Number(celsius);
  const valid = celsius.trim() !== '' && Number.isFinite(num) && num >= -273.15;
  const res = valid ? cToF(num) : null;

  const benchmarks = [
    { label: 'Absolute Zero', c: -273.15 },
    { label: 'Water Freezing', c: 0 },
    { label: 'Room Temperature', c: 20 },
    { label: 'Human Body Avg.', c: 37 },
    { label: 'Water Boiling', c: 100 },
  ];

  const copyText = res
    ? `${res.celsius.toFixed(2)} °C = ${res.fahrenheit.toFixed(2)} °F = ${res.kelvin.toFixed(2)} K`
    : '';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end gap-4">
        <div className="flex-1 max-w-sm">
          <label htmlFor="c2f-input" className={labelCls}>
            Temperature in Celsius (°C)
          </label>
          <input
            id="c2f-input"
            type="number"
            step="0.1"
            value={celsius}
            onChange={(e) => setCelsius(e.target.value)}
            className={inputCls}
            placeholder="e.g., 25"
          />
        </div>
        <button type="button" onClick={() => setCelsius('25')} className={resetBtnCls}>
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
        {res && <CopyResultButton text={copyText} />}
      </div>

      {!valid && (
        <p role="alert" className="text-sm text-rose-700 dark:text-rose-400">
          Please enter a valid temperature at or above absolute zero (−273.15 °C).
        </p>
      )}

      {res && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <ResultTile label="Fahrenheit (°F)" value={`${res.fahrenheit.toFixed(2)} °F`} accent />
            <ResultTile label="Celsius (°C)" value={`${res.celsius.toFixed(2)} °C`} />
            <ResultTile label="Kelvin (K)" value={`${res.kelvin.toFixed(2)} K`} />
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#D2E7DC] dark:border-[#214034]">
            <table className="w-full text-sm">
              <thead className="bg-[#F3FAF6] dark:bg-[#0B1712] text-xs font-semibold text-[#4A6B5C] dark:text-[#95B3A4]">
                <tr>
                  <th className="px-4 py-2.5 text-left">Reference Point</th>
                  <th className="px-4 py-2.5 text-right">Celsius (°C)</th>
                  <th className="px-4 py-2.5 text-right">Fahrenheit (°F)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3F1EA] dark:divide-[#1D392E] font-data text-xs">
                {benchmarks.map((b) => (
                  <tr key={b.label} className="hover:bg-[#F3FAF6]/60 dark:hover:bg-[#0B1712]/60">
                    <td className="px-4 py-2 font-sans text-[#163326] dark:text-[#EBF5EF]">{b.label}</td>
                    <td className="px-4 py-2 text-right">{b.c.toFixed(2)} °C</td>
                    <td className="px-4 py-2 text-right text-[#15803D] dark:text-[#84CC16] font-semibold">
                      {cToF(b.c).fahrenheit.toFixed(2)} °F
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

// 2. Fahrenheit to Celsius Converter
export function FahrenheitToCelsiusTool() {
  const [fahrenheit, setFahrenheit] = useState<string>('77');
  const num = Number(fahrenheit);
  const valid = fahrenheit.trim() !== '' && Number.isFinite(num) && num >= -459.67;
  const res = valid ? fToC(num) : null;

  const benchmarks = [
    { label: 'Absolute Zero', f: -459.67 },
    { label: 'Equal Point (−40)', f: -40 },
    { label: 'Water Freezing', f: 32 },
    { label: 'Comfortable Warm', f: 72 },
    { label: 'Water Boiling', f: 212 },
  ];

  const copyText = res
    ? `${res.fahrenheit.toFixed(2)} °F = ${res.celsius.toFixed(2)} °C = ${res.kelvin.toFixed(2)} K`
    : '';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end gap-4">
        <div className="flex-1 max-w-sm">
          <label htmlFor="f2c-input" className={labelCls}>
            Temperature in Fahrenheit (°F)
          </label>
          <input
            id="f2c-input"
            type="number"
            step="0.1"
            value={fahrenheit}
            onChange={(e) => setFahrenheit(e.target.value)}
            className={inputCls}
            placeholder="e.g., 77"
          />
        </div>
        <button type="button" onClick={() => setFahrenheit('77')} className={resetBtnCls}>
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
        {res && <CopyResultButton text={copyText} />}
      </div>

      {!valid && (
        <p role="alert" className="text-sm text-rose-700 dark:text-rose-400">
          Please enter a valid temperature at or above absolute zero (−459.67 °F).
        </p>
      )}

      {res && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <ResultTile label="Celsius (°C)" value={`${res.celsius.toFixed(2)} °C`} accent />
            <ResultTile label="Fahrenheit (°F)" value={`${res.fahrenheit.toFixed(2)} °F`} />
            <ResultTile label="Kelvin (K)" value={`${res.kelvin.toFixed(2)} K`} />
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#D2E7DC] dark:border-[#214034]">
            <table className="w-full text-sm">
              <thead className="bg-[#F3FAF6] dark:bg-[#0B1712] text-xs font-semibold text-[#4A6B5C] dark:text-[#95B3A4]">
                <tr>
                  <th className="px-4 py-2.5 text-left">Reference Point</th>
                  <th className="px-4 py-2.5 text-right">Fahrenheit (°F)</th>
                  <th className="px-4 py-2.5 text-right">Celsius (°C)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3F1EA] dark:divide-[#1D392E] font-data text-xs">
                {benchmarks.map((b) => (
                  <tr key={b.label} className="hover:bg-[#F3FAF6]/60 dark:hover:bg-[#0B1712]/60">
                    <td className="px-4 py-2 font-sans text-[#163326] dark:text-[#EBF5EF]">{b.label}</td>
                    <td className="px-4 py-2 text-right">{b.f.toFixed(2)} °F</td>
                    <td className="px-4 py-2 text-right text-[#15803D] dark:text-[#84CC16] font-semibold">
                      {fToC(b.f).celsius.toFixed(2)} °C
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

// 3. Temperature Difference Calculator
export function TemperatureDifferenceCalculatorTool() {
  const [unit, setUnit] = useState<'C' | 'F' | 'K'>('C');
  const [t1, setT1] = useState<string>('18');
  const [t2, setT2] = useState<string>('31.5');

  const n1 = Number(t1);
  const n2 = Number(t2);
  const valid = t1.trim() !== '' && t2.trim() !== '' && Number.isFinite(n1) && Number.isFinite(n2);
  const res = valid ? calculateTempDifference(n1, n2, unit) : null;

  const copyText = res
    ? `Temperature Difference (${n1}°${unit} → ${n2}°${unit}): Δ = ${res.deltaC >= 0 ? '+' : ''}${res.deltaC.toFixed(2)} °C (${res.deltaF >= 0 ? '+' : ''}${res.deltaF.toFixed(2)} °F / ${res.deltaK >= 0 ? '+' : ''}${res.deltaK.toFixed(2)} K) — ${res.direction}.`
    : '';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="td-unit" className={labelCls}>Input Scale</label>
          <select id="td-unit" value={unit} onChange={(e) => setUnit(e.target.value as 'C' | 'F' | 'K')} className={selectCls}>
            <option value="C">Celsius (°C)</option>
            <option value="F">Fahrenheit (°F)</option>
            <option value="K">Kelvin (K)</option>
          </select>
        </div>
        <div>
          <label htmlFor="td-t1" className={labelCls}>Initial Temperature ({unit === 'K' ? 'K' : `°${unit}`})</label>
          <input id="td-t1" type="number" step="0.1" value={t1} onChange={(e) => setT1(e.target.value)} className={inputCls} />
        </div>
        <div>
          <label htmlFor="td-t2" className={labelCls}>Final Temperature ({unit === 'K' ? 'K' : `°${unit}`})</label>
          <input id="td-t2" type="number" step="0.1" value={t2} onChange={(e) => setT2(e.target.value)} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => { setUnit('C'); setT1('18'); setT2('31.5'); }} className={resetBtnCls}>
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
        {res && <CopyResultButton text={copyText} />}
      </div>

      {res && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <ResultTile
            label="Signed Difference (°C / K)"
            value={`${res.deltaC >= 0 ? '+' : ''}${res.deltaC.toFixed(2)} °C`}
            note={res.direction}
            accent
          />
          <ResultTile
            label="Absolute Spread (°C)"
            value={`${res.absDeltaC.toFixed(2)} °C`}
            note="Magnitude ignoring sign"
          />
          <ResultTile
            label="Difference (°F)"
            value={`${res.deltaF >= 0 ? '+' : ''}${res.deltaF.toFixed(2)} °F`}
            note={`Abs: ${res.absDeltaF.toFixed(2)} °F`}
          />
          <ResultTile
            label="Kelvin Change (ΔK)"
            value={`${res.deltaK >= 0 ? '+' : ''}${res.deltaK.toFixed(2)} K`}
            note="Identical step size to °C"
          />
        </div>
      )}
    </div>
  );
}

// 4. Absolute Humidity Calculator
export function AbsoluteHumidityCalculatorTool() {
  const [unit, setUnit] = useState<'C' | 'F'>('C');
  const [tempInput, setTempInput] = useState<string>('28');
  const [rhInput, setRhInput] = useState<string>('65');

  const rawT = Number(tempInput);
  const rh = Number(rhInput);
  const tempC = unit === 'F' ? ((rawT - 32) * 5) / 9 : rawT;
  const valid =
    tempInput.trim() !== '' &&
    rhInput.trim() !== '' &&
    Number.isFinite(rawT) &&
    Number.isFinite(rh) &&
    rh >= 0 &&
    rh <= 100 &&
    tempC >= -40 &&
    tempC <= 60;

  const res = valid ? calculateAbsoluteHumidity(tempC, rh) : null;

  const copyText = res
    ? `Absolute Humidity at ${tempC.toFixed(1)} °C & ${rh}% RH: ${res.absoluteHumidityGm3.toFixed(2)} g/m³ (Actual Vapor Pressure ${res.actualVaporHpa.toFixed(2)} hPa, Specific Humidity ${res.specificHumidityGkg.toFixed(2)} g/kg).`
    : '';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="ah-unit" className={labelCls}>Temperature Unit</label>
          <select id="ah-unit" value={unit} onChange={(e) => setUnit(e.target.value as 'C' | 'F')} className={selectCls}>
            <option value="C">Celsius (°C)</option>
            <option value="F">Fahrenheit (°F)</option>
          </select>
        </div>
        <div>
          <label htmlFor="ah-temp" className={labelCls}>Air Temperature (°{unit})</label>
          <input id="ah-temp" type="number" step="0.5" value={tempInput} onChange={(e) => setTempInput(e.target.value)} className={inputCls} />
        </div>
        <div>
          <label htmlFor="ah-rh" className={labelCls}>Relative Humidity (%)</label>
          <input id="ah-rh" type="number" min="0" max="100" step="1" value={rhInput} onChange={(e) => setRhInput(e.target.value)} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => { setUnit('C'); setTempInput('28'); setRhInput('65'); }} className={resetBtnCls}>
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
        {res && <CopyResultButton text={copyText} />}
      </div>

      {!valid && (
        <p role="alert" className="text-sm text-rose-700 dark:text-rose-400">
          Enter air temperature between −40 °C and +60 °C (−40 °F to 140 °F) and relative humidity between 0% and 100%.
        </p>
      )}

      {res && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <ResultTile
            label="Absolute Humidity"
            value={`${res.absoluteHumidityGm3.toFixed(2)} g/m³`}
            note="Mass of vapor per m³ air"
            accent
          />
          <ResultTile
            label="Actual Vapor Pressure"
            value={`${res.actualVaporHpa.toFixed(2)} hPa`}
            note={`Saturation: ${res.saturationVaporHpa.toFixed(2)} hPa`}
          />
          <ResultTile
            label="Specific Humidity"
            value={`${res.specificHumidityGkg.toFixed(2)} g/kg`}
            note="At 1013.25 hPa sea level"
          />
          <ResultTile
            label="Grains per ft³"
            value={`${res.grainsPerCubicFoot.toFixed(2)} gr/ft³`}
            note="Imperial HVAC moisture unit"
          />
        </div>
      )}
    </div>
  );
}
