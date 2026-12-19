import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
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
import { CopyResultButton } from '../../components/CopyResultButton';
import {
  calculateBusinessCarbon,
  calculateCarEmissions,
  calculateDailyTravelEmissions,
  calculateElectricityCarbon,
  calculateElectricityUsage,
  calculateEnergyEfficiency,
  calculateFlightEmissions,
  calculateHomeEnergyCost,
  calculateHouseholdCarbon,
  calculateLedSavings,
  calculateRenewablePercentage,
  calculateSolarSavings,
} from '../../utils/extendedCalculations';
import { ResultTile } from './WeatherTools';

const inputCls =
  'w-full h-11 px-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm font-data text-[#163326] dark:text-[#EBF5EF] focus:border-[#15803D] dark:focus:border-[#84CC16] focus:outline-none';
const selectCls =
  'w-full h-11 px-3 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm font-medium text-[#163326] dark:text-[#EBF5EF] focus:border-[#15803D] dark:focus:border-[#84CC16] focus:outline-none';
const resetBtnCls =
  'inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl border border-[#D2E7DC] dark:border-[#214034] bg-white dark:bg-[#0B1712] text-xs font-semibold text-[#4A6B5C] dark:text-[#95B3A4] hover:text-[#163326] dark:hover:text-white cursor-pointer';
const labelCls = 'block text-xs font-semibold text-[#4A6B5C] dark:text-[#95B3A4] mb-1.5';

function FactorDisclosure() {
  return (
    <p className="text-xs text-[#4A6B5C] dark:text-[#95B3A4] bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] rounded-xl px-3.5 py-2.5">
      <strong>Illustrative Estimate Notice:</strong> Default emission factors are editable placeholders for demonstration only—enter your utility provider or official inventory factor (e.g., EPA, DEFRA, IEA) for accurate calculations. Results are not official audited measurements.
    </p>
  );
}

// 10. Household Carbon Footprint Calculator
export function HouseholdCarbonFootprintTool() {
  const defaults = {
    residents: 3,
    electricityKwhMonth: 450,
    electricityFactorKgPerKwh: 0.44,
    naturalGasUnitsMonth: 35,
    gasFactorKgPerUnit: 2.02,
    householdWasteKgWeek: 18,
    wasteFactorKgPerKg: 0.45,
    vehicleFuelLitersMonth: 90,
    fuelFactorKgPerLiter: 2.31,
  };
  const [form, setForm] = useState(defaults);
  const res = calculateHouseholdCarbon(form);
  const chartData = [
    { name: 'Electricity', value: Number(res.electricityTons.toFixed(2)), fill: '#15803D' },
    { name: 'Gas / Heating', value: Number(res.gasTons.toFixed(2)), fill: '#0284C7' },
    { name: 'Vehicle Fuel', value: Number(res.fuelTons.toFixed(2)), fill: '#92400E' },
    { name: 'Waste', value: Number(res.wasteTons.toFixed(2)), fill: '#84CC16' },
  ];

  const copyText = `Household Carbon Footprint Estimate: ${res.totalTons.toFixed(2)} tCO₂e/year total (${res.perPersonTons.toFixed(2)} tCO₂e/person across ${form.residents} residents). Note: Configurable illustrative factor estimate.`;

  return (
    <div className="space-y-6">
      <FactorDisclosure />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="hcf-res" className={labelCls}>Household Residents</label>
          <input id="hcf-res" type="number" min="1" value={form.residents} onChange={(e) => setForm({ ...form, residents: Math.max(1, Number(e.target.value) || 1) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hcf-kwh" className={labelCls}>Electricity Usage (kWh / month)</label>
          <input id="hcf-kwh" type="number" min="0" value={form.electricityKwhMonth} onChange={(e) => setForm({ ...form, electricityKwhMonth: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hcf-ef" className={labelCls}>Custom Electricity Factor (kg CO₂e / kWh)</label>
          <input id="hcf-ef" type="number" min="0" step="0.01" value={form.electricityFactorKgPerKwh} onChange={(e) => setForm({ ...form, electricityFactorKgPerKwh: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hcf-gas" className={labelCls}>Natural Gas (m³ / month)</label>
          <input id="hcf-gas" type="number" min="0" value={form.naturalGasUnitsMonth} onChange={(e) => setForm({ ...form, naturalGasUnitsMonth: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hcf-gf" className={labelCls}>Custom Gas Factor (kg CO₂e / m³)</label>
          <input id="hcf-gf" type="number" min="0" step="0.01" value={form.gasFactorKgPerUnit} onChange={(e) => setForm({ ...form, gasFactorKgPerUnit: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hcf-waste" className={labelCls}>Household Waste (kg / week)</label>
          <input id="hcf-waste" type="number" min="0" value={form.householdWasteKgWeek} onChange={(e) => setForm({ ...form, householdWasteKgWeek: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hcf-fuel" className={labelCls}>Vehicle Fuel (Liters / month)</label>
          <input id="hcf-fuel" type="number" min="0" value={form.vehicleFuelLitersMonth} onChange={(e) => setForm({ ...form, vehicleFuelLitersMonth: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hcf-ff" className={labelCls}>Custom Fuel Factor (kg CO₂e / L)</label>
          <input id="hcf-ff" type="number" min="0" step="0.01" value={form.fuelFactorKgPerLiter} onChange={(e) => setForm({ ...form, fuelFactorKgPerLiter: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hcf-wf" className={labelCls}>Custom Waste Factor (kg CO₂e / kg)</label>
          <input id="hcf-wf" type="number" min="0" step="0.01" value={form.wasteFactorKgPerKg} onChange={(e) => setForm({ ...form, wasteFactorKgPerKg: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => setForm(defaults)} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span></button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultTile label="Total Household CO₂e" value={`${res.totalTons.toFixed(2)} t/yr`} accent />
        <ResultTile label="Per Resident" value={`${res.perPersonTons.toFixed(2)} t/yr`} />
        <ResultTile label="Electricity Share" value={`${res.electricityTons.toFixed(2)} t/yr`} />
        <ResultTile label="Fuel & Gas Share" value={`${(res.fuelTons + res.gasTons).toFixed(2)} t/yr`} />
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#4A6B5C" />
            <YAxis tick={{ fontSize: 11 }} stroke="#4A6B5C" unit=" t" />
            <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#EBF5EF', fontSize: 12 }} />
            <Bar dataKey="value" name="Annual tCO₂e" radius={[6, 6, 0, 0]}>
              {chartData.map((d) => <Cell key={d.name} fill={d.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// 11. Car Carbon Emissions Calculator
export function CarCarbonEmissionsTool() {
  const [unit, setUnit] = useState<'km' | 'mi'>('km');
  const [distance, setDistance] = useState(150);
  const [tripsPerYear, setTripsPerYear] = useState(52);
  const [consumption, setConsumption] = useState(7.5); // L/100km
  const [fuelType, setFuelType] = useState<'gasoline' | 'diesel' | 'lpg' | 'custom'>('gasoline');
  const [customFactor, setCustomFactor] = useState(2.31);

  const factor = fuelType === 'gasoline' ? 2.31 : fuelType === 'diesel' ? 2.68 : fuelType === 'lpg' ? 1.51 : customFactor;
  const distKm = unit === 'mi' ? distance * 1.60934 : distance;
  const res = calculateCarEmissions(distKm, consumption, factor, tripsPerYear);

  const copyText = `Car Carbon Emissions Estimate: ${res.emissionsKg.toFixed(1)} kg CO₂e/yr (${res.emissionsTons.toFixed(2)} tCO₂e/yr) over ${res.totalAnnualKm.toFixed(0)} km, fuel used ${res.fuelLiters.toFixed(1)} L.`;

  return (
    <div className="space-y-6">
      <FactorDisclosure />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="car-unit" className={labelCls}>Distance Unit</label>
          <select id="car-unit" value={unit} onChange={(e) => setUnit(e.target.value as 'km' | 'mi')} className={selectCls}>
            <option value="km">Kilometers (km)</option>
            <option value="mi">Miles (mi)</option>
          </select>
        </div>
        <div>
          <label htmlFor="car-dist" className={labelCls}>Distance per Trip ({unit})</label>
          <input id="car-dist" type="number" min="0" value={distance} onChange={(e) => setDistance(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="car-trips" className={labelCls}>Trips per Year</label>
          <input id="car-trips" type="number" min="1" value={tripsPerYear} onChange={(e) => setTripsPerYear(Math.max(1, Number(e.target.value) || 1))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="car-cons" className={labelCls}>Fuel Economy (L / 100 km)</label>
          <input id="car-cons" type="number" min="0" step="0.1" value={consumption} onChange={(e) => setConsumption(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="car-fuel" className={labelCls}>Fuel Type (Default Combustion Factor)</label>
          <select id="car-fuel" value={fuelType} onChange={(e) => setFuelType(e.target.value as typeof fuelType)} className={selectCls}>
            <option value="gasoline">Gasoline / Petrol (~2.31 kg/L)</option>
            <option value="diesel">Diesel (~2.68 kg/L)</option>
            <option value="lpg">LPG (~1.51 kg/L)</option>
            <option value="custom">Custom Factor (Enter below)</option>
          </select>
        </div>
        <div>
          <label htmlFor="car-cf" className={labelCls}>Custom Factor (kg CO₂e / Liter)</label>
          <input
            id="car-cf"
            type="number"
            min="0"
            step="0.01"
            value={fuelType === 'custom' ? customFactor : factor}
            onChange={(e) => { setFuelType('custom'); setCustomFactor(Math.max(0, Number(e.target.value) || 0)); }}
            className={inputCls}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => { setUnit('km'); setDistance(150); setTripsPerYear(52); setConsumption(7.5); setFuelType('gasoline'); setCustomFactor(2.31); }} className={resetBtnCls}>
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span>
        </button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultTile label="Annual CO₂e Emissions" value={`${res.emissionsTons.toFixed(2)} t`} note={`${res.emissionsKg.toFixed(0)} kg CO₂e`} accent />
        <ResultTile label="Intensity per km" value={`${res.emissionsPerKmG.toFixed(0)} g/km`} note="Tailpipe combustion estimate" />
        <ResultTile label="Annual Fuel Consumed" value={`${res.fuelLiters.toFixed(1)} L`} note={`${res.fuelGallonsUS.toFixed(1)} US gal`} />
        <ResultTile label="Total Annual Distance" value={`${res.totalAnnualKm.toFixed(0)} km`} note={`${(res.totalAnnualKm * 0.621371).toFixed(0)} mi`} />
      </div>
    </div>
  );
}

// 12. Flight Carbon Emissions Estimator
export function FlightCarbonEmissionsTool() {
  const [oneWayKm, setOneWayKm] = useState(1400);
  const [roundTrip, setRoundTrip] = useState(true);
  const [passengers, setPassengers] = useState(1);
  const [cabin, setCabin] = useState(1);
  const [radiative, setRadiative] = useState(1.9);
  const [customFactor, setCustomFactor] = useState(0.115);

  const res = calculateFlightEmissions(oneWayKm, roundTrip, passengers, cabin, radiative, customFactor);
  const copyText = `Flight Carbon Estimate (${roundTrip ? 'Round-Trip' : 'One-Way'}, ${res.totalDistanceKm} km, ${passengers} pax): ${res.totalKg.toFixed(1)} kg CO₂e (${res.totalTons.toFixed(2)} tCO₂e).`;

  return (
    <div className="space-y-6">
      <FactorDisclosure />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="fl-dist" className={labelCls}>One-Way Distance (km)</label>
          <input id="fl-dist" type="number" min="0" value={oneWayKm} onChange={(e) => setOneWayKm(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="fl-trip" className={labelCls}>Trip Type</label>
          <select id="fl-trip" value={roundTrip ? 'rt' : 'ow'} onChange={(e) => setRoundTrip(e.target.value === 'rt')} className={selectCls}>
            <option value="rt">Round-Trip (2× distance)</option>
            <option value="ow">One-Way</option>
          </select>
        </div>
        <div>
          <label htmlFor="fl-pax" className={labelCls}>Passengers</label>
          <input id="fl-pax" type="number" min="1" value={passengers} onChange={(e) => setPassengers(Math.max(1, Number(e.target.value) || 1))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="fl-cabin" className={labelCls}>Cabin Class Multiplier (Illustrative)</label>
          <select id="fl-cabin" value={cabin} onChange={(e) => setCabin(Number(e.target.value))} className={selectCls}>
            <option value={1}>Economy (1.0×)</option>
            <option value={1.6}>Premium Economy (1.6×)</option>
            <option value={2.9}>Business Class (2.9×)</option>
            <option value={4.0}>First Class (4.0×)</option>
          </select>
        </div>
        <div>
          <label htmlFor="fl-rf" className={labelCls}>High-Altitude Radiative Factor</label>
          <select id="fl-rf" value={radiative} onChange={(e) => setRadiative(Number(e.target.value))} className={selectCls}>
            <option value={1.0}>CO₂ Only (1.0×)</option>
            <option value={1.9}>Include Non-CO₂ Effects (1.9× illustrative)</option>
          </select>
        </div>
        <div>
          <label htmlFor="fl-fac" className={labelCls}>Base Factor (kg CO₂ / passenger-km)</label>
          <input id="fl-fac" type="number" min="0" step="0.005" value={customFactor} onChange={(e) => setCustomFactor(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => { setOneWayKm(1400); setRoundTrip(true); setPassengers(1); setCabin(1); setRadiative(1.9); setCustomFactor(0.115); }} className={resetBtnCls}>
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span>
        </button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultTile label="Total Flight Emissions" value={`${res.totalKg.toFixed(0)} kg`} note={`${res.totalTons.toFixed(2)} tCO₂e`} accent />
        <ResultTile label="Per Passenger" value={`${res.perPassengerKg.toFixed(0)} kg`} note="CO₂e estimate" />
        <ResultTile label="Total Distance" value={`${res.totalDistanceKm.toLocaleString()} km`} note={`${res.totalDistanceMiles.toFixed(0)} mi`} />
        <ResultTile label="Factor Applied" value={`${(customFactor * cabin * radiative).toFixed(3)}`} note="kg CO₂e / pax-km" />
      </div>
    </div>
  );
}

// 13. Electricity Carbon Footprint Calculator
export function ElectricityCarbonFootprintTool() {
  const [kwh, setKwh] = useState(400);
  const [period, setPeriod] = useState<12 | 52 | 365 | 1>(12);
  const [factor, setFactor] = useState(0.44);

  const res = calculateElectricityCarbon(kwh, period, factor);
  const copyText = `Electricity Carbon Estimate: ${res.annualCo2Kg.toFixed(1)} kg CO₂e/yr (${res.annualCo2Tons.toFixed(2)} tCO₂e/yr) for ${res.annualKwh.toFixed(0)} kWh/yr at ${factor} kg/kWh.`;

  return (
    <div className="space-y-6">
      <FactorDisclosure />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="ec-kwh" className={labelCls}>Electricity Consumption (kWh)</label>
          <input id="ec-kwh" type="number" min="0" value={kwh} onChange={(e) => setKwh(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="ec-per" className={labelCls}>Billing / Input Period</label>
          <select id="ec-per" value={period} onChange={(e) => setPeriod(Number(e.target.value) as typeof period)} className={selectCls}>
            <option value={12}>Per Month (×12)</option>
            <option value={52}>Per Week (×52)</option>
            <option value={365}>Per Day (×365)</option>
            <option value={1}>Per Year (×1)</option>
          </select>
        </div>
        <div>
          <label htmlFor="ec-fac" className={labelCls}>Grid Factor (kg CO₂e / kWh — editable)</label>
          <input id="ec-fac" type="number" min="0" step="0.01" value={factor} onChange={(e) => setFactor(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => { setKwh(400); setPeriod(12); setFactor(0.44); }} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span></button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultTile label="Annual Emissions" value={`${res.annualCo2Tons.toFixed(2)} tCO₂e`} note={`${res.annualCo2Kg.toFixed(1)} kg CO₂e`} accent />
        <ResultTile label="Selected Period CO₂e" value={`${res.periodCo2Kg.toFixed(1)} kg`} />
        <ResultTile label="Annual Electricity" value={`${res.annualKwh.toLocaleString()} kWh`} />
      </div>
    </div>
  );
}

// 14. Daily Travel Emissions Calculator
export function DailyTravelEmissionsTool() {
  const [dailyKm, setDailyKm] = useState(24);
  const [daysWeek, setDaysWeek] = useState(5);
  const [weeksYear, setWeeksYear] = useState(48);
  const [modeFactor, setModeFactor] = useState(0.17);
  const [modeLabel, setModeLabel] = useState('car');

  const res = calculateDailyTravelEmissions(dailyKm, daysWeek, weeksYear, modeFactor);
  const presets: Record<string, { label: string; factor: number }> = {
    car: { label: 'Petrol Car (Solo)', factor: 0.17 },
    ev: { label: 'Electric Car (Grid Avg.)', factor: 0.06 },
    bus: { label: 'Public Bus', factor: 0.089 },
    rail: { label: 'Commuter Rail / Metro', factor: 0.041 },
    motorbike: { label: 'Motorbike / Scooter', factor: 0.103 },
    bicycle: { label: 'Bicycle / Walking', factor: 0.0 },
  };

  const copyText = `Daily Travel Emissions Estimate (${res.annualKm.toFixed(0)} km/yr): ${res.annualKg.toFixed(1)} kg CO₂e/yr (${res.annualTons.toFixed(2)} tCO₂e/yr).`;

  return (
    <div className="space-y-6">
      <FactorDisclosure />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="dt-mode" className={labelCls}>Commute Mode Preset</label>
          <select
            id="dt-mode"
            value={modeLabel}
            onChange={(e) => {
              const key = e.target.value;
              setModeLabel(key);
              if (presets[key]) setModeFactor(presets[key].factor);
            }}
            className={selectCls}
          >
            {Object.entries(presets).map(([k, v]) => (
              <option key={k} value={k}>{v.label} (~{v.factor} kg/km)</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="dt-km" className={labelCls}>Round-Trip Distance (km / day)</label>
          <input id="dt-km" type="number" min="0" value={dailyKm} onChange={(e) => setDailyKm(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="dt-days" className={labelCls}>Commute Days / Week</label>
          <input id="dt-days" type="number" min="1" max="7" value={daysWeek} onChange={(e) => setDaysWeek(Math.min(7, Math.max(1, Number(e.target.value) || 1)))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="dt-wks" className={labelCls}>Active Weeks / Year</label>
          <input id="dt-wks" type="number" min="1" max="52" value={weeksYear} onChange={(e) => setWeeksYear(Math.min(52, Math.max(1, Number(e.target.value) || 1)))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="dt-fac" className={labelCls}>Custom Factor (kg CO₂e / km)</label>
          <input id="dt-fac" type="number" min="0" step="0.005" value={modeFactor} onChange={(e) => setModeFactor(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => { setDailyKm(24); setDaysWeek(5); setWeeksYear(48); setModeLabel('car'); setModeFactor(0.17); }} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span></button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultTile label="Annual Emissions" value={`${res.annualTons.toFixed(2)} tCO₂e`} note={`${res.annualKg.toFixed(0)} kg/yr`} accent />
        <ResultTile label="Daily Emissions" value={`${res.dailyKg.toFixed(2)} kg`} />
        <ResultTile label="Weekly Emissions" value={`${res.weeklyKg.toFixed(2)} kg`} />
        <ResultTile label="Annual Distance" value={`${res.annualKm.toLocaleString()} km`} />
      </div>
    </div>
  );
}

// 15. Business Carbon Footprint Estimator
export function BusinessCarbonFootprintTool() {
  const defaults = {
    annualElectricityKwh: 45000,
    electricityFactorKgPerKwh: 0.44,
    annualFuelLiters: 4000,
    fuelFactorKgPerLiter: 2.31,
    annualBusinessFlightKm: 30000,
    flightFactorKgPerKm: 0.16,
    annualWasteTons: 12,
    wasteFactorKgPerTon: 450,
    employeeCount: 25,
  };
  const [form, setForm] = useState(defaults);
  const res = calculateBusinessCarbon(form);
  const chartData = [
    { name: 'Scope 1 (Fuel)', value: Number(res.scope1Tons.toFixed(2)), fill: '#92400E' },
    { name: 'Scope 2 (Power)', value: Number(res.scope2Tons.toFixed(2)), fill: '#15803D' },
    { name: 'Scope 3 (Travel+Waste)', value: Number(res.scope3Tons.toFixed(2)), fill: '#0284C7' },
  ];

  const copyText = `Business Carbon Estimate (${form.employeeCount} staff): ${res.totalTons.toFixed(2)} tCO₂e/yr (${res.perEmployeeTons.toFixed(2)} t/employee). Scope 1: ${res.scope1Tons.toFixed(2)}t, Scope 2: ${res.scope2Tons.toFixed(2)}t, Scope 3 (selected): ${res.scope3Tons.toFixed(2)}t.`;

  return (
    <div className="space-y-6">
      <FactorDisclosure />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="bc-emp" className={labelCls}>Employees</label>
          <input id="bc-emp" type="number" min="1" value={form.employeeCount} onChange={(e) => setForm({ ...form, employeeCount: Math.max(1, Number(e.target.value) || 1) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="bc-kwh" className={labelCls}>Annual Electricity (kWh)</label>
          <input id="bc-kwh" type="number" min="0" value={form.annualElectricityKwh} onChange={(e) => setForm({ ...form, annualElectricityKwh: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="bc-ef" className={labelCls}>Electricity Factor (kg CO₂e/kWh)</label>
          <input id="bc-ef" type="number" min="0" step="0.01" value={form.electricityFactorKgPerKwh} onChange={(e) => setForm({ ...form, electricityFactorKgPerKwh: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="bc-fuel" className={labelCls}>Annual Fleet Fuel (Liters)</label>
          <input id="bc-fuel" type="number" min="0" value={form.annualFuelLiters} onChange={(e) => setForm({ ...form, annualFuelLiters: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="bc-ff" className={labelCls}>Fuel Factor (kg CO₂e/L)</label>
          <input id="bc-ff" type="number" min="0" step="0.01" value={form.fuelFactorKgPerLiter} onChange={(e) => setForm({ ...form, fuelFactorKgPerLiter: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="bc-fl" className={labelCls}>Business Flights (pax-km / yr)</label>
          <input id="bc-fl" type="number" min="0" value={form.annualBusinessFlightKm} onChange={(e) => setForm({ ...form, annualBusinessFlightKm: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="bc-flf" className={labelCls}>Flight Factor (kg CO₂e/pax-km)</label>
          <input id="bc-flf" type="number" min="0" step="0.01" value={form.flightFactorKgPerKm} onChange={(e) => setForm({ ...form, flightFactorKgPerKm: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="bc-w" className={labelCls}>Annual Waste (metric tons)</label>
          <input id="bc-w" type="number" min="0" value={form.annualWasteTons} onChange={(e) => setForm({ ...form, annualWasteTons: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="bc-wf" className={labelCls}>Waste Factor (kg CO₂e/ton)</label>
          <input id="bc-wf" type="number" min="0" step="10" value={form.wasteFactorKgPerTon} onChange={(e) => setForm({ ...form, wasteFactorKgPerTon: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => setForm(defaults)} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span></button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultTile label="Total Organizational CO₂e" value={`${res.totalTons.toFixed(2)} t/yr`} accent />
        <ResultTile label="Per Employee" value={`${res.perEmployeeTons.toFixed(2)} t/yr`} />
        <ResultTile label="Scope 1 + Scope 2" value={`${(res.scope1Tons + res.scope2Tons).toFixed(2)} t/yr`} />
        <ResultTile label="Scope 3 (Travel+Waste)" value={`${res.scope3Tons.toFixed(2)} t/yr`} />
      </div>

      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#4A6B5C" />
            <YAxis tick={{ fontSize: 11 }} stroke="#4A6B5C" unit=" t" />
            <Tooltip contentStyle={{ backgroundColor: '#0B1712', borderColor: '#214034', borderRadius: 10, color: '#EBF5EF', fontSize: 12 }} />
            <Bar dataKey="value" name="Annual tCO₂e" radius={[6, 6, 0, 0]}>
              {chartData.map((d) => <Cell key={d.name} fill={d.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// 18 & 24. Electricity Usage Calculator & Appliance Electricity Cost Calculator (distinct defaults & copy)
export function ElectricityUsageCalculatorTool({ mode = 'usage' }: { mode?: 'usage' | 'appliance' }) {
  const defaultWatts = mode === 'appliance' ? 1500 : 1200;
  const defaultHours = mode === 'appliance' ? 4 : 6;
  const [watts, setWatts] = useState(defaultWatts);
  const [qty, setQty] = useState(1);
  const [hoursDay, setHoursDay] = useState(defaultHours);
  const [daysMonth, setDaysMonth] = useState(30);
  const [tariff, setTariff] = useState(0.15);
  const [gridFactor, setGridFactor] = useState(0.44);

  const res = calculateElectricityUsage(watts, qty, hoursDay, daysMonth, tariff, gridFactor);
  const copyText = `${mode === 'appliance' ? 'Appliance Electricity Cost' : 'Electricity Usage'}: ${res.monthlyKwh.toFixed(1)} kWh/mo (${res.annualKwh.toFixed(0)} kWh/yr), Cost ${res.monthlyCost.toFixed(2)}/mo (${res.annualCost.toFixed(2)}/yr), Est. CO₂ ${res.annualCo2Kg.toFixed(1)} kg/yr.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor={`eu-w-${mode}`} className={labelCls}>Power Rating (Watts)</label>
          <input id={`eu-w-${mode}`} type="number" min="0" value={watts} onChange={(e) => setWatts(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
        <div>
          <label htmlFor={`eu-q-${mode}`} className={labelCls}>Quantity</label>
          <input id={`eu-q-${mode}`} type="number" min="1" value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))} className={inputCls} />
        </div>
        <div>
          <label htmlFor={`eu-h-${mode}`} className={labelCls}>Usage Hours / Day</label>
          <input id={`eu-h-${mode}`} type="number" min="0" max="24" step="0.5" value={hoursDay} onChange={(e) => setHoursDay(Math.min(24, Math.max(0, Number(e.target.value) || 0)))} className={inputCls} />
        </div>
        <div>
          <label htmlFor={`eu-d-${mode}`} className={labelCls}>Active Days / Month</label>
          <input id={`eu-d-${mode}`} type="number" min="1" max="31" value={daysMonth} onChange={(e) => setDaysMonth(Math.min(31, Math.max(1, Number(e.target.value) || 1)))} className={inputCls} />
        </div>
        <div>
          <label htmlFor={`eu-t-${mode}`} className={labelCls}>Tariff per kWh (Your Currency)</label>
          <input id={`eu-t-${mode}`} type="number" min="0" step="0.01" value={tariff} onChange={(e) => setTariff(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
        <div>
          <label htmlFor={`eu-g-${mode}`} className={labelCls}>Custom Grid Factor (kg CO₂e / kWh)</label>
          <input id={`eu-g-${mode}`} type="number" min="0" step="0.01" value={gridFactor} onChange={(e) => setGridFactor(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => { setWatts(defaultWatts); setQty(1); setHoursDay(defaultHours); setDaysMonth(30); setTariff(0.15); setGridFactor(0.44); }} className={resetBtnCls}>
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span>
        </button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultTile label="Monthly Cost" value={`${res.monthlyCost.toFixed(2)}`} note={`${res.dailyCost.toFixed(2)} / day`} accent />
        <ResultTile label="Annual Cost" value={`${res.annualCost.toFixed(2)}`} note="365-day projection" />
        <ResultTile label="Monthly Usage" value={`${res.monthlyKwh.toFixed(2)} kWh`} note={`${res.dailyKwh.toFixed(2)} kWh/day`} />
        <ResultTile label="Est. Annual CO₂e" value={`${res.annualCo2Kg.toFixed(1)} kg`} note={`${res.annualKwh.toFixed(0)} kWh/yr`} />
      </div>
    </div>
  );
}

// 19. Home Energy Cost Calculator
export function HomeEnergyCostTool() {
  const defaults = {
    electricityKwhMonth: 420,
    electricityRate: 0.16,
    gasUnitsMonth: 30,
    gasRate: 1.1,
    heatingFuelUnitsMonth: 0,
    heatingFuelRate: 1.4,
    fixedMonthlyCharges: 14,
  };
  const [form, setForm] = useState(defaults);
  const res = calculateHomeEnergyCost(form);

  const copyText = `Home Energy Cost Estimate: ${res.monthlyTotal.toFixed(2)}/month (${res.annualTotal.toFixed(2)}/year) — Electricity ${res.electricityCost.toFixed(2)}, Gas ${res.gasCost.toFixed(2)}, Heating Fuel ${res.heatingCost.toFixed(2)}, Fixed ${res.fixedMonthlyCharges.toFixed(2)}.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="hec-ek" className={labelCls}>Electricity (kWh / month)</label>
          <input id="hec-ek" type="number" min="0" value={form.electricityKwhMonth} onChange={(e) => setForm({ ...form, electricityKwhMonth: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hec-er" className={labelCls}>Electricity Rate / kWh</label>
          <input id="hec-er" type="number" min="0" step="0.01" value={form.electricityRate} onChange={(e) => setForm({ ...form, electricityRate: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hec-gu" className={labelCls}>Gas (units / month)</label>
          <input id="hec-gu" type="number" min="0" value={form.gasUnitsMonth} onChange={(e) => setForm({ ...form, gasUnitsMonth: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hec-gr" className={labelCls}>Gas Rate / unit</label>
          <input id="hec-gr" type="number" min="0" step="0.01" value={form.gasRate} onChange={(e) => setForm({ ...form, gasRate: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hec-hu" className={labelCls}>Heating Fuel (L / month)</label>
          <input id="hec-hu" type="number" min="0" value={form.heatingFuelUnitsMonth} onChange={(e) => setForm({ ...form, heatingFuelUnitsMonth: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hec-hr" className={labelCls}>Heating Fuel Rate / L</label>
          <input id="hec-hr" type="number" min="0" step="0.01" value={form.heatingFuelRate} onChange={(e) => setForm({ ...form, heatingFuelRate: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="hec-fc" className={labelCls}>Fixed Monthly Standing Charges</label>
          <input id="hec-fc" type="number" min="0" step="0.5" value={form.fixedMonthlyCharges} onChange={(e) => setForm({ ...form, fixedMonthlyCharges: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => setForm(defaults)} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span></button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultTile label="Monthly Total Bill" value={res.monthlyTotal.toFixed(2)} note="In your currency" accent />
        <ResultTile label="Annual Estimated Cost" value={res.annualTotal.toFixed(2)} note="12-month projection" />
        <ResultTile label="Electricity Cost" value={res.electricityCost.toFixed(2)} note="per month" />
        <ResultTile label="Gas & Heating Cost" value={(res.gasCost + res.heatingCost).toFixed(2)} note="per month" />
      </div>
    </div>
  );
}

// 20. Renewable Energy Percentage Calculator
export function RenewableEnergyPercentageTool() {
  const [solar, setSolar] = useState(180);
  const [wind, setWind] = useState(90);
  const [hydro, setHydro] = useState(40);
  const [other, setOther] = useState(15);
  const [nonRenewable, setNonRenewable] = useState(275);

  const res = calculateRenewablePercentage(solar, wind, hydro, other, nonRenewable);
  const copyText = `Renewable Energy Share: ${res.renewablePct.toFixed(1)}% renewable (${res.renewableTotal.toFixed(0)} kWh) vs ${res.nonRenewablePct.toFixed(1)}% non-renewable (${res.nonRenewableTotal.toFixed(0)} kWh). Total: ${res.totalEnergy.toFixed(0)} kWh.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label htmlFor="re-sol" className={labelCls}>Solar (kWh)</label>
          <input id="re-sol" type="number" min="0" value={solar} onChange={(e) => setSolar(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="re-win" className={labelCls}>Wind (kWh)</label>
          <input id="re-win" type="number" min="0" value={wind} onChange={(e) => setWind(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="re-hyd" className={labelCls}>Hydro (kWh)</label>
          <input id="re-hyd" type="number" min="0" value={hydro} onChange={(e) => setHydro(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="re-oth" className={labelCls}>Other Renewable</label>
          <input id="re-oth" type="number" min="0" value={other} onChange={(e) => setOther(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="re-non" className={labelCls}>Fossil / Grid Non-RE</label>
          <input id="re-non" type="number" min="0" value={nonRenewable} onChange={(e) => setNonRenewable(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => { setSolar(180); setWind(90); setHydro(40); setOther(15); setNonRenewable(275); }} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span></button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="h-4 w-full rounded-full overflow-hidden bg-[#D2E7DC] dark:bg-[#214034] flex">
        <div className="bg-[#15803D] transition-all duration-300 h-full" style={{ width: `${Math.min(100, res.renewablePct)}%` }} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultTile label="Renewable Share" value={`${res.renewablePct.toFixed(1)}%`} accent />
        <ResultTile label="Non-Renewable Share" value={`${res.nonRenewablePct.toFixed(1)}%`} />
        <ResultTile label="Total Renewable" value={`${res.renewableTotal.toLocaleString()} kWh`} />
        <ResultTile label="Total Energy Mix" value={`${res.totalEnergy.toLocaleString()} kWh`} />
      </div>
    </div>
  );
}

// 21. Solar Energy Savings Calculator
export function SolarEnergySavingsTool() {
  const defaults = {
    systemSizeKw: 5,
    peakSunHoursPerDay: 4.8,
    performanceRatio: 0.8,
    electricityRatePerKwh: 0.16,
    installationCost: 8000,
    gridFactorKgPerKwh: 0.44,
  };
  const [form, setForm] = useState(defaults);
  const res = calculateSolarSavings(form);

  const copyText = `Solar Energy Savings Estimate (${form.systemSizeKw} kW): ${res.annualKwh.toFixed(0)} kWh/yr, ${res.annualSavings.toFixed(2)}/yr estimated savings, simple payback ~${res.simplePaybackYears.toFixed(1)} yrs. Illustrative only.`;

  return (
    <div className="space-y-6">
      <FactorDisclosure />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="ss-kw" className={labelCls}>Solar Array Size (kW DC)</label>
          <input id="ss-kw" type="number" min="0.5" step="0.5" value={form.systemSizeKw} onChange={(e) => setForm({ ...form, systemSizeKw: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="ss-psh" className={labelCls}>Avg. Peak Sun Hours / Day</label>
          <input id="ss-psh" type="number" min="0.5" max="12" step="0.1" value={form.peakSunHoursPerDay} onChange={(e) => setForm({ ...form, peakSunHoursPerDay: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="ss-pr" className={labelCls}>System Performance Ratio (0.6–0.9)</label>
          <input id="ss-pr" type="number" min="0.5" max="0.95" step="0.01" value={form.performanceRatio} onChange={(e) => setForm({ ...form, performanceRatio: Math.min(0.95, Math.max(0.5, Number(e.target.value) || 0.8)) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="ss-rate" className={labelCls}>Electricity Tariff / kWh</label>
          <input id="ss-rate" type="number" min="0" step="0.01" value={form.electricityRatePerKwh} onChange={(e) => setForm({ ...form, electricityRatePerKwh: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="ss-cost" className={labelCls}>Upfront Installation Cost</label>
          <input id="ss-cost" type="number" min="0" step="100" value={form.installationCost} onChange={(e) => setForm({ ...form, installationCost: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="ss-gf" className={labelCls}>Grid Carbon Factor (kg CO₂e / kWh)</label>
          <input id="ss-gf" type="number" min="0" step="0.01" value={form.gridFactorKgPerKwh} onChange={(e) => setForm({ ...form, gridFactorKgPerKwh: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => setForm(defaults)} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span></button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultTile label="Annual Generation" value={`${res.annualKwh.toFixed(0)} kWh`} note={`${res.dailyKwh.toFixed(1)} kWh/day`} accent />
        <ResultTile label="Est. Annual Savings" value={res.annualSavings.toFixed(2)} note="Not guaranteed" />
        <ResultTile label="Simple Payback" value={`${res.simplePaybackYears.toFixed(1)} yrs`} note="Excl. financing/degradation" />
        <ResultTile label="Est. CO₂ Avoided" value={`${res.annualCo2AvoidedTons.toFixed(2)} t/yr`} note={`${res.annualCo2AvoidedKg.toFixed(0)} kg/yr`} />
      </div>
    </div>
  );
}

// 22. Energy Efficiency Calculator
export function EnergyEfficiencyCalculatorTool() {
  const [usefulOut, setUsefulOut] = useState(820);
  const [totalIn, setTotalIn] = useState(1000);
  const [unit, setUnit] = useState('kWh');

  const res = calculateEnergyEfficiency(usefulOut, totalIn);
  const copyText = `Energy Efficiency: ${res.efficiencyPct.toFixed(2)}% (Useful Output ${usefulOut} ${unit} / Total Input ${totalIn} ${unit}, Loss ${res.wasteEnergy.toFixed(2)} ${unit}).`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="ee-u" className={labelCls}>Energy Unit</label>
          <select id="ee-u" value={unit} onChange={(e) => setUnit(e.target.value)} className={selectCls}>
            <option value="kWh">Kilowatt-hours (kWh)</option>
            <option value="MJ">Megajoules (MJ)</option>
            <option value="W">Watts (W)</option>
            <option value="BTU">BTU</option>
          </select>
        </div>
        <div>
          <label htmlFor="ee-out" className={labelCls}>Useful Energy Output ({unit})</label>
          <input id="ee-out" type="number" min="0" value={usefulOut} onChange={(e) => setUsefulOut(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
        <div>
          <label htmlFor="ee-in" className={labelCls}>Total Energy Input ({unit})</label>
          <input id="ee-in" type="number" min="0" value={totalIn} onChange={(e) => setTotalIn(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => { setUsefulOut(820); setTotalIn(1000); setUnit('kWh'); }} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span></button>
        <CopyResultButton text={copyText} />
      </div>

      {res.exceedsIdeal && (
        <p className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 rounded-xl px-3.5 py-2">
          Note: Output exceeds input (&gt;100%). This occurs only in heat pumps / COP thermal transfer systems that move ambient heat rather than purely converting energy.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultTile label="Energy Efficiency" value={`${res.efficiencyPct.toFixed(2)}%`} accent />
        <ResultTile label="Energy Lost / Waste" value={`${res.wasteEnergy.toFixed(2)} ${unit}`} />
        <ResultTile label="Loss Share" value={`${res.wastePct.toFixed(2)}%`} />
      </div>
    </div>
  );
}

// 23. LED Energy Savings Calculator
export function LedEnergySavingsTool() {
  const defaults = {
    bulbCount: 15,
    oldWatts: 60,
    ledWatts: 9,
    hoursPerDay: 5,
    electricityRate: 0.16,
    gridFactorKgPerKwh: 0.44,
  };
  const [form, setForm] = useState(defaults);
  const res = calculateLedSavings(form);

  const copyText = `LED Energy Savings (${form.bulbCount} bulbs, ${form.oldWatts}W → ${form.ledWatts}W): ${res.kwhSavedPerYear.toFixed(0)} kWh/yr saved (${res.reductionPct.toFixed(1)}%), Cost Savings ${res.annualCostSavings.toFixed(2)}/yr, Est. CO₂ avoided ${res.annualCo2SavedKg.toFixed(1)} kg/yr.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="led-cnt" className={labelCls}>Number of Bulbs</label>
          <input id="led-cnt" type="number" min="1" value={form.bulbCount} onChange={(e) => setForm({ ...form, bulbCount: Math.max(1, Number(e.target.value) || 1) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="led-old" className={labelCls}>Old Bulb Wattage (W)</label>
          <input id="led-old" type="number" min="1" value={form.oldWatts} onChange={(e) => setForm({ ...form, oldWatts: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="led-new" className={labelCls}>LED Bulb Wattage (W)</label>
          <input id="led-new" type="number" min="1" value={form.ledWatts} onChange={(e) => setForm({ ...form, ledWatts: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="led-hrs" className={labelCls}>Daily Usage (Hours / day)</label>
          <input id="led-hrs" type="number" min="0" max="24" step="0.5" value={form.hoursPerDay} onChange={(e) => setForm({ ...form, hoursPerDay: Math.min(24, Math.max(0, Number(e.target.value) || 0)) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="led-rate" className={labelCls}>Electricity Tariff / kWh</label>
          <input id="led-rate" type="number" min="0" step="0.01" value={form.electricityRate} onChange={(e) => setForm({ ...form, electricityRate: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="led-gf" className={labelCls}>Grid Factor (kg CO₂e / kWh)</label>
          <input id="led-gf" type="number" min="0" step="0.01" value={form.gridFactorKgPerKwh} onChange={(e) => setForm({ ...form, gridFactorKgPerKwh: Math.max(0, Number(e.target.value) || 0) })} className={inputCls} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => setForm(defaults)} className={resetBtnCls}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span>Reset</span></button>
        <CopyResultButton text={copyText} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ResultTile label="Annual kWh Saved" value={`${res.kwhSavedPerYear.toFixed(0)} kWh`} note={`${res.reductionPct.toFixed(1)}% reduction`} accent />
        <ResultTile label="Annual Cost Saved" value={res.annualCostSavings.toFixed(2)} note="In your currency" />
        <ResultTile label="Old vs. LED (kWh/yr)" value={`${res.oldAnnualKwh.toFixed(0)} → ${res.ledAnnualKwh.toFixed(0)}`} />
        <ResultTile label="Est. CO₂ Saved" value={`${res.annualCo2SavedKg.toFixed(1)} kg/yr`} />
      </div>
    </div>
  );
}
