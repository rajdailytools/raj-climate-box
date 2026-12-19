import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { CopyResultButton } from '../../components/CopyResultButton';
import {
  calculateHouseholdWaterUsage,
  calculateRainwaterHarvesting,
  calculateRecyclingSavings,
  calculateTreeAbsorption,
  calculateWasteGeneration,
  calculateWaterTankCapacity,
  convertRainfallUnit,
  RainUnit,
} from '../../utils/extendedCalculations';
import { ResultTile } from './WeatherTools';

const inputCls =
  'w-full h-11 px-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm font-data text-[#163326] dark:text-[#EBF5EF] focus:border-[#15803D] dark:focus:border-[#84CC16] focus:outline-none';
const selectCls =
  'w-full h-11 px-3 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm font-medium text-[#163326] dark:text-[#EBF5F6] focus:border-[#15803D] dark:focus:border-[#84CC16] focus:outline-none';
const resetBtnCls =
  'inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl border border-[#D2E7DC] dark:border-[#214034] bg-white dark:bg-[#0B1712] text-xs font-semibold text-[#4A6B5C] dark:text-[#95B3A4] hover:text-[#163326] dark:hover:text-white cursor-pointer';
const labelCls = 'block text-xs font-semibold text-[#4A6B5C] dark:text-[#95B3A4] mb-1.5';

// 26. Household Water Usage Calculator
export function HouseholdWaterUsageTool() {
  const defaults = {
    residents: 4,
    showersPerPersonDay: 1,
    avgShowerMinutes: 7,
    showerFlowLpm: 8.5,
    toiletFlushesPerPersonDay: 5,
    flushVolumeL: 6,
    laundryLoadsWeek: 4,
    laundryLitersPerLoad: 65,
    dishwasherLoadsWeek: 4,
    dishwasherLitersPerLoad: 14,
    otherDailyLitersPerPerson: 25,
  };
  const [form, setForm] = useState(defaults);
  const res = calculateHouseholdWaterUsage(form);

  const copyText = `Household Water Usage (${form.residents} residents): ${res.totalDailyL.toFixed(0)} L/day (${res.perPersonDailyL.toFixed(0)} L/person/day), ${res.monthlyM3.toFixed(1)} m³/month, ${res.annualLiters.toLocaleString()} L/year.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="hw-res" className={labelCls}>Residents</label>
          <input id="hw-res" type="number" min="1" value={form.residents} onChange={(e) => setForm({ ...form, residents: Math.max(1, Number(e.target.value) || 1) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hw-sm" className={labelCls}>Avg. Shower Duration (min)</label>
          <input id="hw-sm" type="number" min="0" value={form.avgShowerMinutes} onChange={(e) => setForm({ ...form, avgShowerMinutes: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hw-sf" className={labelCls}>Showerhead Flow (L/min)</label>
          <input id="hw-sf" type="number" min="1" step="0.5" value={form.showerFlowLpm} onChange={(e) => setForm({ ...form, showerFlowLpm: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hw-tf" className={labelCls}>Toilet Flushes / Person / Day</label>
          <input id="hw-tf" type="number" min="0" value={form.toiletFlushesPerPersonDay} onChange={(e) => setForm({ ...form, toiletFlushesPerPersonDay: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hw-fv" className={labelCls}>Flush Volume (L / flush)</label>
          <input id="hw-fv" type="number" min="1" step="0.5" value={form.flushVolumeL} onChange={(e) => setForm({ ...form, flushVolumeL: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hw-ll" className={labelCls}>Laundry Loads / Week</label>
          <input id="hw-ll" type="number" min="0" value={form.laundryLoadsWeek} onChange={(e) => setForm({ ...form, laundryLoadsWeek: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hw-dw" className={labelCls}>Dishwasher Loads / Week</label>
          <input id="hw-dw" type="number" min="0" value={form.dishwasherLoadsWeek} onChange={(e) => setForm({ ...form, dishwasherLoadsWeek: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hw-oth" className={labelCls}>Drinking/Cooking/Other (L/p/day)</label>
          <input id="hw-oth" type="number" min="0" value={form.otherDailyLitersPerPerson} onChange={(e) => setForm({ ...form, otherDailyLitersPerPerson: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => setForm(defaults)} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span></button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultTile label="Daily Household Use" value={`${res.totalDailyL.toFixed(0)} L/day`} accent />
        <ResultTile label="Per Person / Day" value={`${res.perPersonDailyL.toFixed(0)} L`} />
        <ResultTile label="Monthly Volume" value={`${res.monthlyM3.toFixed(1)} m³`} note={`${(res.monthlyM3 * 1000).toFixed(0)} L`} />
        <ResultTile label="Annual Volume" value={`${(res.annualLiters / 1000).toFixed(1)} m³`} note={`${Math.round(res.annualUsGallons).toLocaleString()} US gal`} />
      </div>
    </div>
  );
}

// 27. Rainwater Harvesting Calculator
export function RainwaterHarvestingTool() {
  const defaults = {
    roofAreaM2: 120,
    annualRainfallMm: 950,
    runoffCoefficient: 0.85,
    firstFlushLossPct: 10,
    dailyDemandLiters: 250,
  };
  const [form, setForm] = useState(defaults);
  const res = calculateRainwaterHarvesting(form);

  const copyText = `Rainwater Harvesting Estimate: ${res.netAnnualLiters.toLocaleString()} L/yr (${res.netAnnualM3.toFixed(1)} m³/yr), Avg. ${res.averageDailyYieldL.toFixed(0)} L/day, covers ${res.demandCoveragePct.toFixed(1)}% of annual demand.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="rh-area" className={labelCls}>Roof Catchment Area (m²)</label>
          <input id="rh-area" type="number" min="1" value={form.roofAreaM2} onChange={(e) => setForm({ ...form, roofAreaM2: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="rh-rain" className={labelCls}>Annual Rainfall Depth (mm / yr)</label>
          <input id="rh-rain" type="number" min="0" value={form.annualRainfallMm} onChange={(e) => setForm({ ...form, annualRainfallMm: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="rh-c" className={labelCls}>Surface Runoff Coefficient</label>
          <select id="rh-c" value={form.runoffCoefficient} onChange={(e) => setForm({ ...form, runoffCoefficient: Number(e.target.value) })} className={selectCls}>
            <option value={0.95}>Smooth Metal Roof (0.95)</option>
            <option value={0.85}>Tiled / Slate Roof (0.85)</option>
            <option value={0.75}>Concrete / Flat Roof (0.75)</option>
            <option value={0.60}>Gravel / Asphalt Roof (0.60)</option>
          </select>
        </div>
        <div>
          <label htmlFor="rh-ff" className={labelCls}>First-Flush & Filter Loss (%)</label>
          <input id="rh-ff" type="number" min="0" max="40" value={form.firstFlushLossPct} onChange={(e) => setForm({ ...form, firstFlushLossPct: Math.min(40, Math.max(0, Number(e.target.value) || 0)) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="rh-dem" className={labelCls}>Daily Water Demand (Liters / day)</label>
          <input id="rh-dem" type="number" min="0" value={form.dailyDemandLiters} onChange={(e) => setForm({ ...form, dailyDemandLiters: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => setForm(defaults)} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span></button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultTile label="Harvestable Annual Yield" value={`${Math.round(res.netAnnualLiters).toLocaleString()} L`} note={`${res.netAnnualM3.toFixed(1)} m³/yr`} accent />
        <ResultTile label="Average Daily Yield" value={`${res.averageDailyYieldL.toFixed(0)} L/day`} />
        <ResultTile label="Demand Coverage" value={`${res.demandCoveragePct.toFixed(1)}%`} note="Annual average" />
        <ResultTile label="20-Day Buffer Tank" value={`${Math.round(res.suggestedTankLiters).toLocaleString()} L`} note="Planning guideline" />
      </div>
    </div>
  );
}

// 28. Water Tank Capacity Calculator
export function WaterTankCapacityTool() {
  const [shape, setShape] = useState<'cylinder' | 'rectangle'>('cylinder');
  const [unit, setUnit] = useState<'m' | 'ft'>('m');
  const [dim1, setDim1] = useState(1.5);
  const [dim2, setDim2] = useState(2.2);
  const [dim3, setDim3] = useState(1.5);

  const toM = (v: number) => (unit === 'ft' ? v * 0.3048 : v);
  const res = calculateWaterTankCapacity(shape, toM(dim1), toM(dim2), toM(dim3));

  const copyText = `Water Tank Capacity (${shape}): ${res.liters.toFixed(0)} L (${res.volumeM3.toFixed(2)} m³ | ${res.usGallons.toFixed(0)} US gal | ${res.imperialGallons.toFixed(0)} UK gal). Water mass ~${res.weightKg.toFixed(0)} kg.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label htmlFor="wt-shape" className={labelCls}>Tank Shape</label>
          <select id="wt-shape" value={shape} onChange={(e) => setShape(e.target.value as 'cylinder' | 'rectangle')} className={selectCls}>
            <option value="cylinder">Cylindrical</option>
            <option value="rectangle">Rectangular</option>
          </select>
        </div>
        <div>
          <label htmlFor="wt-unit" className={labelCls}>Dimension Unit</label>
          <select id="wt-unit" value={unit} onChange={(e) => setUnit(e.target.value as 'm' | 'ft')} className={selectCls}>
            <option value="m">Meters (m)</option>
            <option value="ft">Feet (ft)</option>
          </select>
        </div>
        <div>
          <label htmlFor="wt-d1" className={labelCls}>{shape === 'cylinder' ? `Diameter (${unit})` : `Length (${unit})`}</label>
          <input id="wt-d1" type="number" min="0" step="0.1" value={dim1} onChange={(e) => setDim1(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="wt-d2" className={labelCls}>{shape === 'cylinder' ? `Height (${unit})` : `Width (${unit})`}</label>
          <input id="wt-d2" type="number" min="0" step="0.1" value={dim2} onChange={(e) => setDim2(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
        {shape === 'rectangle' && (
          <div>
            <label htmlFor="wt-d3" className={labelCls}>{`Height (${unit})`}</label>
            <input id="wt-d3" type="number" min="0" step="0.1" value={dim3} onChange={(e) => setDim3(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => { setShape('cylinder'); setUnit('m'); setDim1(1.5); setDim2(2.2); setDim3(1.5); }} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span></button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultTile label="Capacity (Liters)" value={`${Math.round(res.liters).toLocaleString()} L`} accent />
        <ResultTile label="Volume (m³)" value={`${res.volumeM3.toFixed(2)} m³`} />
        <ResultTile label="US / UK Gallons" value={`${Math.round(res.usGallons).toLocaleString()} US`} note={`${Math.round(res.imperialGallons).toLocaleString()} Imp gal`} />
        <ResultTile label="Water Mass" value={`${Math.round(res.weightKg).toLocaleString()} kg`} note="When 100% full" />
      </div>
    </div>
  );
}

// 29. Rainfall Unit Converter
export function RainfallUnitConverterTool() {
  const [value, setValue] = useState(25);
  const [unit, setUnit] = useState<RainUnit>('mm');
  const res = convertRainfallUnit(value, unit);

  const copyText = `Rainfall Conversion (${value} ${unit}): ${res.mm.toFixed(2)} mm = ${res.cm.toFixed(2)} cm = ${res.in.toFixed(3)} in = ${res.m.toFixed(4)} m (${res.litersPerM2.toFixed(2)} L/m²).`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
        <div>
          <label htmlFor="ru-val" className={labelCls}>Rainfall Depth</label>
          <input id="ru-val" type="number" min="0" step="0.1" value={value} onChange={(e) => setValue(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="ru-unit" className={labelCls}>Input Unit</label>
          <select id="ru-unit" value={unit} onChange={(e) => setUnit(e.target.value as RainUnit)} className={selectCls}>
            <option value="mm">Millimeters (mm)</option>
            <option value="cm">Centimeters (cm)</option>
            <option value="in">Inches (in)</option>
            <option value="m">Meters (m)</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => { setValue(25); setUnit('mm'); }} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span></button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultTile label="Millimeters (mm)" value={`${res.mm.toFixed(2)} mm`} accent={unit !== 'mm'} />
        <ResultTile label="Inches (in)" value={`${res.in.toFixed(3)} in`} accent={unit === 'mm'} />
        <ResultTile label="Centimeters (cm)" value={`${res.cm.toFixed(2)} cm`} />
        <ResultTile label="Volume Yield" value={`${res.litersPerM2.toFixed(1)} L/m²`} note={`${Math.round(res.litersPerHectare).toLocaleString()} L/ha`} />
      </div>
    </div>
  );
}

// 30. Waste Generation Calculator
export function WasteGenerationTool() {
  const defaults = { people: 4, dailyKgPerPerson: 1.2, recycledPct: 25, compostedPct: 15 };
  const [form, setForm] = useState(defaults);
  const res = calculateWasteGeneration(form);

  const copyText = `Waste Generation Estimate (${form.people} people): ${res.annualTotalKg.toFixed(0)} kg/yr (${res.annualTons.toFixed(2)} t/yr) — Recycled ${res.annualRecycledKg.toFixed(0)} kg, Composted ${res.annualCompostedKg.toFixed(0)} kg, Landfill ${res.annualLandfillKg.toFixed(0)} kg.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="wg-ppl" className={labelCls}>People / Residents</label>
          <input id="wg-ppl" type="number" min="1" value={form.people} onChange={(e) => setForm({ ...form, people: Math.max(1, Number(e.target.value) || 1) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="wg-kg" className={labelCls}>Waste per Person (kg / day)</label>
          <input id="wg-kg" type="number" min="0" step="0.1" value={form.dailyKgPerPerson} onChange={(e) => setForm({ ...form, dailyKgPerPerson: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="wg-rec" className={labelCls}>Recycled Share (%)</label>
          <input id="wg-rec" type="number" min="0" max="100" value={form.recycledPct} onChange={(e) => setForm({ ...form, recycledPct: Math.min(100, Math.max(0, Number(e.target.value) || 0)) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="wg-cmp" className={labelCls}>Composted Share (%)</label>
          <input id="wg-cmp" type="number" min="0" max="100" value={form.compostedPct} onChange={(e) => setForm({ ...form, compostedPct: Math.min(100, Math.max(0, Number(e.target.value) || 0)) })} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => setForm(defaults)} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span></button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultTile label="Annual Total Waste" value={`${res.annualTons.toFixed(2)} t`} note={`${res.annualTotalKg.toFixed(0)} kg/yr`} accent />
        <ResultTile label="Diverted (Recycled)" value={`${res.annualRecycledKg.toFixed(0)} kg/yr`} />
        <ResultTile label="Diverted (Compost)" value={`${res.annualCompostedKg.toFixed(0)} kg/yr`} />
        <ResultTile label="Landfill / Residual" value={`${res.annualLandfillKg.toFixed(0)} kg/yr`} note={`${res.landfillShare.toFixed(0)}% of total`} />
      </div>
    </div>
  );
}

// 31. Recycling Savings Estimator
export function RecyclingSavingsTool() {
  const defaults = {
    paperKgMonth: 8,
    plasticKgMonth: 4,
    glassKgMonth: 5,
    aluminumKgMonth: 1.5,
    paperCo2Factor: 0.9,
    plasticCo2Factor: 1.5,
    glassCo2Factor: 0.3,
    aluminumCo2Factor: 9.0,
  };
  const [form, setForm] = useState(defaults);
  const res = calculateRecyclingSavings(form);

  const copyText = `Recycling Savings Estimate: ${res.totalMassKg.toFixed(1)} kg recycled/yr, estimated ${res.co2SavedKg.toFixed(1)} kg CO₂e avoided (${res.co2SavedTons.toFixed(2)} t/yr) using configurable illustrative factors.`;

  return (
    <div className="space-y-6">
      <p className="text-xs text-[#4A6B5C] dark:text-[#95B3A4] bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] rounded-xl px-3.5 py-2.5">
        <strong>Configurable Factors:</strong> Default avoided-emission factors (kg CO₂e saved per kg recycled) are illustrative placeholders only—replace them with your local waste agency or LCA values for exact accounting.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="rc-p" className={labelCls}>Paper/Cardboard (kg/mo)</label>
          <input id="rc-p" type="number" min="0" value={form.paperKgMonth} onChange={(e) => setForm({ ...form, paperKgMonth: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="rc-pl" className={labelCls}>Plastic (kg/mo)</label>
          <input id="rc-pl" type="number" min="0" value={form.plasticKgMonth} onChange={(e) => setForm({ ...form, plasticKgMonth: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="rc-g" className={labelCls}>Glass (kg/mo)</label>
          <input id="rc-g" type="number" min="0" value={form.glassKgMonth} onChange={(e) => setForm({ ...form, glassKgMonth: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="rc-a" className={labelCls}>Aluminum (kg/mo)</label>
          <input id="rc-a" type="number" min="0" step="0.5" value={form.aluminumKgMonth} onChange={(e) => setForm({ ...form, aluminumKgMonth: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="rc-pf" className={labelCls}>Paper Factor (kg CO₂e/kg)</label>
          <input id="rc-pf" type="number" min="0" step="0.1" value={form.paperCo2Factor} onChange={(e) => setForm({ ...form, paperCo2Factor: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="rc-plf" className={labelCls}>Plastic Factor (kg CO₂e/kg)</label>
          <input id="rc-plf" type="number" min="0" step="0.1" value={form.plasticCo2Factor} onChange={(e) => setForm({ ...form, plasticCo2Factor: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="rc-gf" className={labelCls}>Glass Factor (kg CO₂e/kg)</label>
          <input id="rc-gf" type="number" min="0" step="0.1" value={form.glassCo2Factor} onChange={(e) => setForm({ ...form, glassCo2Factor: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="rc-af" className={labelCls}>Aluminum Factor (kg CO₂e/kg)</label>
          <input id="rc-af" type="number" min="0" step="0.1" value={form.aluminumCo2Factor} onChange={(e) => setForm({ ...form, aluminumCo2Factor: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => setForm(defaults)} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span></button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultTile label="Est. Annual CO₂e Avoided" value={`${res.co2SavedKg.toFixed(0)} kg`} note={`${res.co2SavedTons.toFixed(2)} tCO₂e/yr`} accent />
        <ResultTile label="Annual Recycled Mass" value={`${res.totalMassKg.toFixed(1)} kg`} note="All 4 materials combined" />
        <ResultTile label="Aluminum Impact" value={`${(res.aluminumAnnualKg * form.aluminumCo2Factor).toFixed(0)} kg`} note="CO₂e avoided/yr" />
      </div>
    </div>
  );
}

// 32. Tree Carbon Absorption Estimator
export function TreeCarbonAbsorptionTool() {
  const [treeCount, setTreeCount] = useState(25);
  const [climateZone, setClimateZone] = useState<'tropical' | 'temperate' | 'boreal'>('temperate');
  const [maturity, setMaturity] = useState<'sapling' | 'growing' | 'mature'>('growing');
  const [years, setYears] = useState(10);
  const [customRate, setCustomRate] = useState<string>('');

  const parsedCustom = customRate.trim() !== '' ? Number(customRate) : null;
  const res = calculateTreeAbsorption({
    treeCount,
    climateZone,
    maturity,
    years,
    customAnnualKgPerTree: parsedCustom && parsedCustom > 0 ? parsedCustom : null,
  });

  const copyText = `Tree Carbon Absorption Estimate (${treeCount} ${maturity} ${climateZone} trees over ${years} yrs): ${res.annualTotalKg.toFixed(1)} kg CO₂/yr, ${res.cumulativeTotalTons.toFixed(2)} tCO₂ cumulative. Biological estimate only.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label htmlFor="ta-cnt" className={labelCls}>Number of Trees</label>
          <input id="ta-cnt" type="number" min="1" value={treeCount} onChange={(e) => setTreeCount(Math.max(1, Number(e.target.value) || 1))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="ta-zone" className={labelCls}>Climate Biome</label>
          <select id="ta-zone" value={climateZone} onChange={(e) => setClimateZone(e.target.value as typeof climateZone)} className={selectCls}>
            <option value="tropical">Tropical (~25 kg/yr mature)</option>
            <option value="temperate">Temperate (~21.77 kg/yr mature)</option>
            <option value="boreal">Boreal (~13.5 kg/yr mature)</option>
          </select>
        </div>
        <div>
          <label htmlFor="ta-mat" className={labelCls}>Growth Stage</label>
          <select id="ta-mat" value={maturity} onChange={(e) => setMaturity(e.target.value as typeof maturity)} className={selectCls}>
            <option value="sapling">Sapling (0.25×)</option>
            <option value="growing">Young / Growing (0.65×)</option>
            <option value="mature">Mature Canopy (1.0×)</option>
          </select>
        </div>
        <div>
          <label htmlFor="ta-yrs" className={labelCls}>Timeframe (Years)</label>
          <input id="ta-yrs" type="number" min="1" max="100" value={years} onChange={(e) => setYears(Math.min(100, Math.max(1, Number(e.target.value) || 1)))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="ta-cust" className={labelCls}>Custom kg/tree/yr (Optional)</label>
          <input id="ta-cust" type="number" min="0" step="0.5" placeholder="Auto" value={customRate} onChange={(e) => setCustomRate(e.target.value)} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => { setTreeCount(25); setClimateZone('temperate'); setMaturity('growing'); setYears(10); setCustomRate(''); }} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span></button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultTile label="Annual CO₂ Absorbed" value={`${res.annualTotalKg.toFixed(0)} kg/yr`} note={`${res.annualTotalTons.toFixed(2)} tCO₂/yr`} accent />
        <ResultTile label="Cumulative Total" value={`${res.cumulativeTotalTons.toFixed(2)} tCO₂`} note={`Over ${years} years`} />
        <ResultTile label="Rate per Tree" value={`${res.perTreeKgYear.toFixed(2)} kg/yr`} />
        <ResultTile label="Estimate Type" value="Biological Range" note="Varies by species & soil" />
      </div>
    </div>
  );
}
