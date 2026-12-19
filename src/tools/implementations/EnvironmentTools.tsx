import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { RotateCcw } from 'lucide-react';
import { CopyResultButton } from '../../components/CopyResultButton';
import {
  calculateCarbonFootprint,
  calculateHouseholdEnergy,
  calculateSolarRadiation,
  calculateTreeCarbonOffset,
  calculateWaterFootprint,
  CarbonInputs,
  WaterInputs,
} from '../../utils/calculations';
import { ResultTile } from './WeatherTools';

const inputCls =
  'w-full h-11 px-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm font-data text-[#163326] dark:text-[#E8F4ED] focus:border-[#15803D] dark:focus:border-[#84CC16] focus:outline-none';
const selectCls =
  'w-full h-11 px-3 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm font-medium text-[#163326] dark:text-[#E8F4ED] focus:border-[#15803D] dark:focus:border-[#84CC16] focus:outline-none';
const resetBtnCls =
  'inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl border border-[#D2E7DC] dark:border-[#214034] bg-white dark:bg-[#0B1712] text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] hover:text-[#163326] dark:hover:text-white cursor-pointer';

// 16. Carbon Footprint Calculator
export function CarbonFootprintCalculatorTool() {
  const defaultState: CarbonInputs = {
    electricityKwhMonth: 350,
    gridIntensityKgPerKwh: 0.44,
    carKmWeek: 120,
    fuelEfficiencyLPer100Km: 7.0,
    shortFlightsPerYear: 2,
    longFlightsPerYear: 0,
    dietType: 'balanced',
  };

  const [inputs, setInputs] = useState<CarbonInputs>(defaultState);
  const res = calculateCarbonFootprint(inputs);

  const chartData = [
    { name: 'Electricity', tons: Number(res.electricityTons.toFixed(2)), fill: '#15803D' },
    { name: 'Road Travel', tons: Number(res.transportTons.toFixed(2)), fill: '#0284C7' },
    { name: 'Flights', tons: Number(res.flightsTons.toFixed(2)), fill: '#F5C76B' },
    { name: 'Diet', tons: Number(res.dietTons.toFixed(2)), fill: '#84CC16' },
  ];

  const copyText = `Estimated Annual Carbon Footprint: ${res.totalTons.toFixed(2)} tCO₂e/yr (Electricity ${res.electricityTons.toFixed(2)}t, Car ${res.transportTons.toFixed(2)}t, Flights ${res.flightsTons.toFixed(2)}t, Diet ${res.dietTons.toFixed(2)}t). Note: Activity-factor estimate, not a metered audit.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="cf-kwh" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">
            Monthly Electricity (kWh)
          </label>
          <input
            id="cf-kwh"
            type="number"
            min="0"
            value={inputs.electricityKwhMonth}
            onChange={(e) => setInputs({ ...inputs, electricityKwhMonth: Number(e.target.value) || 0 })}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="cf-grid" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">
            Regional Electricity Grid
          </label>
          <select
            id="cf-grid"
            value={inputs.gridIntensityKgPerKwh}
            onChange={(e) => setInputs({ ...inputs, gridIntensityKgPerKwh: Number(e.target.value) })}
            className={selectCls}
          >
            <option value={0.44}>Global Average (~0.44 kg/kWh)</option>
            <option value={0.71}>India Grid Average (~0.71 kg/kWh)</option>
            <option value={0.39}>United States Average (~0.39 kg/kWh)</option>
            <option value={0.25}>European Union Average (~0.25 kg/kWh)</option>
            <option value={0.08}>Hydro / Clean Renewable Grid (~0.08 kg/kWh)</option>
          </select>
        </div>
        <div>
          <label htmlFor="cf-car" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">
            Car Driving (km / week)
          </label>
          <input
            id="cf-car"
            type="number"
            min="0"
            value={inputs.carKmWeek}
            onChange={(e) => setInputs({ ...inputs, carKmWeek: Number(e.target.value) || 0 })}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="cf-fuel" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">
            Fuel Economy (L / 100 km)
          </label>
          <input
            id="cf-fuel"
            type="number"
            min="0"
            step="0.5"
            value={inputs.fuelEfficiencyLPer100Km}
            onChange={(e) => setInputs({ ...inputs, fuelEfficiencyLPer100Km: Number(e.target.value) || 0 })}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="cf-flights" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">
            Short / Long Flights per Year
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              id="cf-flights"
              type="number"
              min="0"
              aria-label="Short flights per year"
              value={inputs.shortFlightsPerYear}
              onChange={(e) => setInputs({ ...inputs, shortFlightsPerYear: Number(e.target.value) || 0 })}
              className={inputCls}
              placeholder="Short"
            />
            <input
              type="number"
              min="0"
              aria-label="Long flights per year"
              value={inputs.longFlightsPerYear}
              onChange={(e) => setInputs({ ...inputs, longFlightsPerYear: Number(e.target.value) || 0 })}
              className={inputCls}
              placeholder="Long"
            />
          </div>
        </div>
        <div>
          <label htmlFor="cf-diet" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">
            Dietary Profile
          </label>
          <select
            id="cf-diet"
            value={inputs.dietType}
            onChange={(e) => setInputs({ ...inputs, dietType: e.target.value as CarbonInputs['dietType'] })}
            className={selectCls}
          >
            <option value="vegan">Plant-Based / Vegan (~1.5 t/yr)</option>
            <option value="vegetarian">Vegetarian (~1.7 t/yr)</option>
            <option value="balanced">Balanced Omnivore (~2.5 t/yr)</option>
            <option value="high-meat">High-Meat Diet (~3.3 t/yr)</option>
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-xs text-[#4F6B5D] dark:text-[#8AA697]">
          Estimate Model — based on average IEA/EPA/DEFRA lifecycle emission factors
        </span>
        <div className="flex gap-2">
          <button type="button" onClick={() => setInputs(defaultState)} className={resetBtnCls}>
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
          <CopyResultButton text={copyText} />
        </div>
      </div>

      <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <ResultTile label="Estimated Annual CO₂e" value={`${res.totalTons.toFixed(2)} tCO₂e`} />
          <ResultTile
            label="vs. Global Avg (4.7 t/yr)"
            value={`${res.totalTons >= res.worldAverageTons ? '+' : ''}${(res.totalTons - res.worldAverageTons).toFixed(2)} t`}
          />
          <ResultTile label="Mature Tree Equivalent" value={`~${res.treesToOffsetPerYear} trees/yr`} />
        </div>

        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#6B8778" />
              <YAxis tick={{ fontSize: 11 }} stroke="#6B8778" unit=" t" />
              <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#E8F4ED', fontSize: 12 }} />
              <Bar dataKey="tons" name="Metric Tons CO₂e/yr" radius={[6, 6, 0, 0]}>
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

// 17. Water Footprint Calculator
export function WaterFootprintCalculatorTool() {
  const defaultState: WaterInputs = {
    showerMinutesDay: 8,
    laundryLoadsWeek: 3,
    dishwasherLoadsWeek: 4,
    dietType: 'average',
    householdSize: 3,
  };

  const [inputs, setInputs] = useState<WaterInputs>(defaultState);
  const res = calculateWaterFootprint(inputs);

  const copyText = `Estimated Water Footprint: Direct ${Math.round(res.directPerPersonDay)} L/day + Virtual Food Water ${Math.round(res.virtualPerPersonDay)} L/day = ${Math.round(res.totalPerPersonDay)} L/day per person (${res.householdAnnualM3.toFixed(0)} m³/yr for household of ${inputs.householdSize}).`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label htmlFor="wf-shower" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Shower (min/day)</label>
          <input id="wf-shower" type="number" min="0" value={inputs.showerMinutesDay} onChange={(e) => setInputs({ ...inputs, showerMinutesDay: Number(e.target.value) || 0 })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="wf-laundry" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Laundry (loads/wk)</label>
          <input id="wf-laundry" type="number" min="0" value={inputs.laundryLoadsWeek} onChange={(e) => setInputs({ ...inputs, laundryLoadsWeek: Number(e.target.value) || 0 })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="wf-dish" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Dishwasher (loads/wk)</label>
          <input id="wf-dish" type="number" min="0" value={inputs.dishwasherLoadsWeek} onChange={(e) => setInputs({ ...inputs, dishwasherLoadsWeek: Number(e.target.value) || 0 })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="wf-size" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Household Members</label>
          <input id="wf-size" type="number" min="1" value={inputs.householdSize} onChange={(e) => setInputs({ ...inputs, householdSize: Math.max(1, Number(e.target.value) || 1) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="wf-diet" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Diet Pattern</label>
          <select id="wf-diet" value={inputs.dietType} onChange={(e) => setInputs({ ...inputs, dietType: e.target.value as WaterInputs['dietType'] })} className={selectCls}>
            <option value="plant-based">Plant-Based</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="average">Average Mixed</option>
            <option value="meat-heavy">High-Meat Diet</option>
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-xs text-[#4F6B5D] dark:text-[#8AA697]">Water Footprint Network & EPA WaterSense estimation model</span>
        <div className="flex gap-2">
          <button type="button" onClick={() => setInputs(defaultState)} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" /> Reset</button>
          <CopyResultButton text={copyText} />
        </div>
      </div>

      <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <ResultTile label="Direct Tap Water / Day" value={`${Math.round(res.directPerPersonDay)} L`} />
          <ResultTile label="Virtual Diet Water / Day" value={`${Math.round(res.virtualPerPersonDay).toLocaleString()} L`} />
          <ResultTile label="Total per Person / Day" value={`${Math.round(res.totalPerPersonDay).toLocaleString()} L`} />
          <ResultTile label="Household Annual Volume" value={`${Math.round(res.householdAnnualM3).toLocaleString()} m³`} />
        </div>
      </div>
    </div>
  );
}

// 18. Household Energy Calculator
export function HouseholdEnergyCalculatorTool() {
  const defaultState = {
    hvacKw: 1.8,
    hvacHoursDay: 5,
    appliancesKwhDay: 6.0,
    lightingWatts: 150,
    lightingHoursDay: 5,
    electricityRatePerKwh: 0.14,
    gridEmissionKgPerKwh: 0.44,
  };

  const [inputs, setInputs] = useState(defaultState);
  const res = calculateHouseholdEnergy(inputs);

  const chartData = [
    { category: 'HVAC / Cooling', kwh: Math.round(res.hvacKwhMonth) },
    { category: 'Appliances', kwh: Math.round(res.appliancesKwhMonth) },
    { category: 'Lighting', kwh: Math.round(res.lightingKwhMonth) },
  ];

  const copyText = `Household Energy Estimate: ${res.totalKwhMonth.toFixed(1)} kWh/month (${res.annualKwh.toFixed(0)} kWh/yr), Estimated Cost $${res.monthlyCost.toFixed(2)}/mo ($${res.annualCost.toFixed(0)}/yr), Grid CO₂e ~${Math.round(res.annualCo2Kg)} kg/yr.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="en-hvac-kw" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">HVAC / AC Power (kW)</label>
          <input id="en-hvac-kw" type="number" step="0.1" min="0" value={inputs.hvacKw} onChange={(e) => setInputs({ ...inputs, hvacKw: Number(e.target.value) || 0 })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="en-hvac-h" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">HVAC Runtime (hrs/day)</label>
          <input id="en-hvac-h" type="number" step="0.5" min="0" max="24" value={inputs.hvacHoursDay} onChange={(e) => setInputs({ ...inputs, hvacHoursDay: Number(e.target.value) || 0 })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="en-app" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Appliances Load (kWh/day)</label>
          <input id="en-app" type="number" step="0.5" min="0" value={inputs.appliancesKwhDay} onChange={(e) => setInputs({ ...inputs, appliancesKwhDay: Number(e.target.value) || 0 })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="en-light-w" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Total Lighting (Watts)</label>
          <input id="en-light-w" type="number" min="0" value={inputs.lightingWatts} onChange={(e) => setInputs({ ...inputs, lightingWatts: Number(e.target.value) || 0 })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="en-rate" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Tariff ($ per kWh)</label>
          <input id="en-rate" type="number" step="0.01" min="0" value={inputs.electricityRatePerKwh} onChange={(e) => setInputs({ ...inputs, electricityRatePerKwh: Number(e.target.value) || 0 })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="en-grid" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Grid Carbon Factor (kg/kWh)</label>
          <input id="en-grid" type="number" step="0.01" min="0" value={inputs.gridEmissionKgPerKwh} onChange={(e) => setInputs({ ...inputs, gridEmissionKgPerKwh: Number(e.target.value) || 0 })} className={inputCls} />
        </div>
      </div>

      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-xs text-[#4F6B5D] dark:text-[#8AA697]">Estimate based on constant 30-day duty cycle</span>
        <div className="flex gap-2">
          <button type="button" onClick={() => setInputs(defaultState)} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" /> Reset</button>
          <CopyResultButton text={copyText} />
        </div>
      </div>

      <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] space-y-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <ResultTile label="Monthly Usage" value={`${res.totalKwhMonth.toFixed(1)} kWh`} />
          <ResultTile label="Annual Usage" value={`${Math.round(res.annualKwh).toLocaleString()} kWh`} />
          <ResultTile label="Est. Monthly Cost" value={`$${res.monthlyCost.toFixed(2)}`} />
          <ResultTile label="Annual Grid CO₂e" value={`${Math.round(res.annualCo2Kg).toLocaleString()} kg`} />
        </div>
        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
              <XAxis dataKey="category" tick={{ fontSize: 12 }} stroke="#6B8778" />
              <YAxis tick={{ fontSize: 11 }} stroke="#6B8778" unit=" kWh" />
              <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#E8F4ED', fontSize: 12 }} />
              <Bar dataKey="kwh" name="Monthly kWh" fill="#0284C7" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

// 19. Solar Radiation Calculator
export function SolarRadiationCalculatorTool() {
  const [lat, setLat] = useState(28.6);
  const [dayOfYear, setDayOfYear] = useState(172); // June 21
  const [cloudPct, setCloudPct] = useState(20);
  const [panelArea, setPanelArea] = useState(15);
  const [efficiency, setEfficiency] = useState(20);

  const res = calculateSolarRadiation(lat, dayOfYear, cloudPct, panelArea, efficiency);

  const reset = () => {
    setLat(28.6);
    setDayOfYear(172);
    setCloudPct(20);
    setPanelArea(15);
    setEfficiency(20);
  };

  const copyText = `Solar Radiation Estimate (Lat ${lat}°, Day ${dayOfYear}, ${cloudPct}% clouds): Surface Insolation ${res.surfaceInsolationKwhM2.toFixed(2)} kWh/m²/day (${res.surfaceMjM2.toFixed(1)} MJ/m²), Peak Noon Irradiance ~${Math.round(res.peakIrradianceWm2)} W/m², Estimated PV Output (${panelArea} m² @ ${efficiency}%) ~${res.estimatedPvKwhDay.toFixed(1)} kWh/day.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label htmlFor="sol-lat" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Latitude (°)</label>
          <input id="sol-lat" type="number" min="-89" max="89" step="0.1" value={lat} onChange={(e) => setLat(Number(e.target.value) || 0)} className={inputCls} />
        </div>
        <div>
          <label htmlFor="sol-doy" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Day of Year (1–365)</label>
          <input id="sol-doy" type="number" min="1" max="365" value={dayOfYear} onChange={(e) => setDayOfYear(Math.min(365, Math.max(1, Number(e.target.value) || 1)))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="sol-cloud" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Cloud Cover (%)</label>
          <input id="sol-cloud" type="number" min="0" max="100" value={cloudPct} onChange={(e) => setCloudPct(Math.min(100, Math.max(0, Number(e.target.value) || 0)))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="sol-area" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">PV Array Area (m²)</label>
          <input id="sol-area" type="number" min="0" value={panelArea} onChange={(e) => setPanelArea(Number(e.target.value) || 0)} className={inputCls} />
        </div>
        <div>
          <label htmlFor="sol-eff" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Panel Efficiency (%)</label>
          <input id="sol-eff" type="number" min="5" max="45" value={efficiency} onChange={(e) => setEfficiency(Number(e.target.value) || 20)} className={inputCls} />
        </div>
      </div>

      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-xs text-[#4F6B5D] dark:text-[#8AA697]">Horizontal clear-sky & Kasten-Czeplak cloud attenuation estimate (0.82 PV performance ratio)</span>
        <div className="flex gap-2">
          <button type="button" onClick={reset} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" /> Reset</button>
          <CopyResultButton text={copyText} />
        </div>
      </div>

      <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <ResultTile label="Surface Insolation" value={`${res.surfaceInsolationKwhM2.toFixed(2)} kWh/m²`} />
          <ResultTile label="Peak Noon Irradiance" value={`${Math.round(res.peakIrradianceWm2)} W/m²`} />
          <ResultTile label="Est. PV Output / Day" value={`${res.estimatedPvKwhDay.toFixed(1)} kWh`} />
          <ResultTile label="Est. PV Output / 30d" value={`${Math.round(res.estimatedPvKwhMonth)} kWh`} />
        </div>
      </div>
    </div>
  );
}

// 20. Tree Carbon Offset Calculator
export function TreeCarbonOffsetCalculatorTool() {
  const [tons, setTons] = useState(5.0);
  const [biome, setBiome] = useState<'tropical' | 'temperate' | 'boreal'>('temperate');
  const [years, setYears] = useState(10);

  const res = calculateTreeCarbonOffset(tons, biome, years);

  const reset = () => {
    setTons(5.0);
    setBiome('temperate');
    setYears(10);
  };

  const copyText = `Tree Carbon Sequestration Estimate (${tons.toFixed(1)} tCO₂/yr in ${biome} biome @ ~${res.rateKgPerTreeYear} kg/tree/yr): ~${res.treesForAnnualOffset} mature trees (${res.recommendedPlantingWithBuffer} saplings including 15% survival buffer, ~${res.estimatedLandAreaHectares} hectares).`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="tr-tons" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Annual Emissions (tCO₂ / yr)</label>
          <input id="tr-tons" type="number" min="0.1" step="0.5" value={tons} onChange={(e) => setTons(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="tr-biome" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Forest Climate Biome</label>
          <select id="tr-biome" value={biome} onChange={(e) => setBiome(e.target.value as 'tropical' | 'temperate' | 'boreal')} className={selectCls}>
            <option value="tropical">Tropical (~25.0 kg CO₂/tree/yr)</option>
            <option value="temperate">Temperate (~21.8 kg CO₂/tree/yr)</option>
            <option value="boreal">Boreal (~13.5 kg CO₂/tree/yr)</option>
          </select>
        </div>
        <div>
          <label htmlFor="tr-years" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">Planning Horizon (Years)</label>
          <input id="tr-years" type="number" min="1" max="50" value={years} onChange={(e) => setYears(Math.max(1, Number(e.target.value) || 1))} className={inputCls} />
        </div>
      </div>

      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-xs text-[#4F6B5D] dark:text-[#8AA697]">Long-term ecological estimate — saplings require 10–20+ years to reach mature sequestration rates</span>
        <div className="flex gap-2">
          <button type="button" onClick={reset} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" /> Reset</button>
          <CopyResultButton text={copyText} />
        </div>
      </div>

      <div className="p-5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <ResultTile label="Mature Tree Equivalents" value={`${res.treesForAnnualOffset.toLocaleString()}`} />
          <ResultTile label="Recommended Saplings (+15%)" value={`${res.recommendedPlantingWithBuffer.toLocaleString()}`} />
          <ResultTile label="Approx. Forest Footprint" value={`${res.estimatedLandAreaHectares} ha`} />
          <ResultTile label={`${years}-Yr Cumulative CO₂`} value={`${res.totalCo2OverHorizonTons.toFixed(1)} t`} />
        </div>
      </div>
    </div>
  );
}
