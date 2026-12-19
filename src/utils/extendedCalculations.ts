/**
 * Extended verified calculation formulas for RajClimateBox 36-tool catalogue.
 * All environmental calculators accept user-configurable emission factors and
 * clearly distinguish exact SI conversions from illustrative estimates.
 */

// 1. Celsius to Fahrenheit & Fahrenheit to Celsius
export function cToF(celsius: number) {
  return {
    celsius,
    fahrenheit: (celsius * 9) / 5 + 32,
    kelvin: celsius + 273.15,
  };
}

export function fToC(fahrenheit: number) {
  const celsius = ((fahrenheit - 32) * 5) / 9;
  return {
    fahrenheit,
    celsius,
    kelvin: celsius + 273.15,
  };
}

// 2. Temperature Difference Calculator
export function calculateTempDifference(
  t1: number,
  t2: number,
  unit: 'C' | 'F' | 'K'
) {
  const toC = (v: number) =>
    unit === 'C' ? v : unit === 'F' ? ((v - 32) * 5) / 9 : v - 273.15;
  const c1 = toC(t1);
  const c2 = toC(t2);
  const deltaC = c2 - c1;
  const absDeltaC = Math.abs(deltaC);
  return {
    c1,
    c2,
    deltaC,
    absDeltaC,
    deltaF: deltaC * (9 / 5),
    absDeltaF: absDeltaC * (9 / 5),
    deltaK: deltaC,
    direction: deltaC > 0 ? 'Warming / Increase' : deltaC < 0 ? 'Cooling / Decrease' : 'No change',
  };
}

// 3. Absolute Humidity Calculator (from Air Temp & Relative Humidity)
export function calculateAbsoluteHumidity(tempC: number, rhPct: number) {
  const rh = Math.min(100, Math.max(0, rhPct));
  const es = 6.1094 * Math.exp((17.625 * tempC) / (243.04 + tempC)); // hPa
  const ea = es * (rh / 100); // hPa
  const tempK = tempC + 273.15;
  // Ideal gas law for water vapor: rho_v = (ea * 100 Pa) / (Rv * T_K) * 1000 g/kg, Rv = 461.5 J/(kg·K)
  const absoluteHumidityGm3 = ((ea * 100) / (461.5 * tempK)) * 1000;
  // Specific humidity approximate at sea-level standard pressure 1013.25 hPa (g/kg)
  const specificHumidityGkg = (622 * ea) / Math.max(1, 1013.25 - 0.378 * ea);
  return {
    saturationVaporHpa: es,
    actualVaporHpa: ea,
    absoluteHumidityGm3,
    specificHumidityGkg,
    grainsPerCubicFoot: absoluteHumidityGm3 * 0.4369957,
  };
}

// 4. Household Carbon Footprint Calculator (configurable factors)
export interface HouseholdCarbonInputs {
  residents: number;
  electricityKwhMonth: number;
  electricityFactorKgPerKwh: number;
  naturalGasUnitsMonth: number;
  gasFactorKgPerUnit: number; // e.g., ~2.02 kg CO2e per m³ natural gas (illustrative default)
  householdWasteKgWeek: number;
  wasteFactorKgPerKg: number; // e.g., ~0.45 kg CO2e/kg landfilled mixed waste (illustrative)
  vehicleFuelLitersMonth: number;
  fuelFactorKgPerLiter: number; // e.g., ~2.31 kg CO2/L gasoline (EPA/DEFRA combustion basis)
}

export function calculateHouseholdCarbon(inputs: HouseholdCarbonInputs) {
  const electricityTons = (inputs.electricityKwhMonth * 12 * inputs.electricityFactorKgPerKwh) / 1000;
  const gasTons = (inputs.naturalGasUnitsMonth * 12 * inputs.gasFactorKgPerUnit) / 1000;
  const wasteTons = (inputs.householdWasteKgWeek * 52 * inputs.wasteFactorKgPerKg) / 1000;
  const fuelTons = (inputs.vehicleFuelLitersMonth * 12 * inputs.fuelFactorKgPerLiter) / 1000;
  const totalTons = electricityTons + gasTons + wasteTons + fuelTons;
  const perPersonTons = inputs.residents > 0 ? totalTons / inputs.residents : totalTons;

  return {
    electricityTons,
    gasTons,
    wasteTons,
    fuelTons,
    totalTons,
    perPersonTons,
  };
}

// 5. Car Carbon Emissions Calculator (distance or fuel-based, configurable factor)
export function calculateCarEmissions(
  distanceKm: number,
  fuelEfficiencyLPer100Km: number,
  factorKgPerLiter: number,
  tripsPerYear: number
) {
  const totalAnnualKm = distanceKm * Math.max(1, tripsPerYear);
  const fuelLiters = (totalAnnualKm * fuelEfficiencyLPer100Km) / 100;
  const emissionsKg = fuelLiters * factorKgPerLiter;
  const emissionsPerKmG = totalAnnualKm > 0 ? (emissionsKg * 1000) / totalAnnualKm : 0;
  return {
    totalAnnualKm,
    fuelLiters,
    emissionsKg,
    emissionsTons: emissionsKg / 1000,
    emissionsPerKmG,
    fuelGallonsUS: fuelLiters * 0.264172,
  };
}

// 6. Flight Carbon Emissions Estimator (great-circle distance input, configurable factor)
export function calculateFlightEmissions(
  oneWayDistanceKm: number,
  roundTrip: boolean,
  passengers: number,
  cabinMultiplier: number,
  radiativeMultiplier: number,
  kgCo2PerPassengerKm: number
) {
  const totalKm = oneWayDistanceKm * (roundTrip ? 2 : 1);
  const perPassengerKg = totalKm * kgCo2PerPassengerKm * cabinMultiplier * radiativeMultiplier;
  const totalKg = perPassengerKg * Math.max(1, passengers);
  return {
    totalDistanceKm: totalKm,
    totalDistanceMiles: totalKm * 0.621371,
    perPassengerKg,
    totalKg,
    totalTons: totalKg / 1000,
  };
}

// 7. Electricity Carbon Footprint Calculator
export function calculateElectricityCarbon(
  kwhPerPeriod: number,
  periodsPerYear: number,
  gridFactorKgPerKwh: number
) {
  const annualKwh = kwhPerPeriod * periodsPerYear;
  const periodCo2Kg = kwhPerPeriod * gridFactorKgPerKwh;
  const annualCo2Kg = annualKwh * gridFactorKgPerKwh;
  return {
    annualKwh,
    periodCo2Kg,
    annualCo2Kg,
    annualCo2Tons: annualCo2Kg / 1000,
  };
}

// 8. Daily Travel Emissions Calculator
export function calculateDailyTravelEmissions(
  dailyRoundTripKm: number,
  daysPerWeek: number,
  weeksPerYear: number,
  modeFactorKgPerKm: number
) {
  const annualKm = dailyRoundTripKm * daysPerWeek * weeksPerYear;
  const dailyKg = dailyRoundTripKm * modeFactorKgPerKm;
  const weeklyKg = dailyKg * daysPerWeek;
  const annualKg = annualKm * modeFactorKgPerKm;
  return {
    annualKm,
    dailyKg,
    weeklyKg,
    annualKg,
    annualTons: annualKg / 1000,
  };
}

// 9. Business Carbon Footprint Estimator (Scope 1 + Scope 2 + Activity Scope 3, user-configurable)
export function calculateBusinessCarbon(inputs: {
  annualElectricityKwh: number;
  electricityFactorKgPerKwh: number;
  annualFuelLiters: number;
  fuelFactorKgPerLiter: number;
  annualBusinessFlightKm: number;
  flightFactorKgPerKm: number;
  annualWasteTons: number;
  wasteFactorKgPerTon: number;
  employeeCount: number;
}) {
  const scope2Tons = (inputs.annualElectricityKwh * inputs.electricityFactorKgPerKwh) / 1000;
  const scope1Tons = (inputs.annualFuelLiters * inputs.fuelFactorKgPerLiter) / 1000;
  const travelTons = (inputs.annualBusinessFlightKm * inputs.flightFactorKgPerKm) / 1000;
  const wasteTons = (inputs.annualWasteTons * inputs.wasteFactorKgPerTon) / 1000;
  const scope3Tons = travelTons + wasteTons;
  const totalTons = scope1Tons + scope2Tons + scope3Tons;
  const perEmployeeTons = inputs.employeeCount > 0 ? totalTons / inputs.employeeCount : totalTons;

  return {
    scope1Tons,
    scope2Tons,
    travelTons,
    wasteTons,
    scope3Tons,
    totalTons,
    perEmployeeTons,
  };
}

// 10. Electricity Usage & Appliance Electricity Cost Calculators
export function calculateElectricityUsage(
  watts: number,
  quantity: number,
  hoursPerDay: number,
  daysPerMonth: number,
  tariffPerKwh: number,
  gridFactorKgPerKwh: number
) {
  const totalWatts = watts * Math.max(1, quantity);
  const dailyKwh = (totalWatts * hoursPerDay) / 1000;
  const monthlyKwh = dailyKwh * daysPerMonth;
  const annualKwh = dailyKwh * 365;
  return {
    totalKw: totalWatts / 1000,
    dailyKwh,
    monthlyKwh,
    annualKwh,
    dailyCost: dailyKwh * tariffPerKwh,
    monthlyCost: monthlyKwh * tariffPerKwh,
    annualCost: annualKwh * tariffPerKwh,
    annualCo2Kg: annualKwh * gridFactorKgPerKwh,
  };
}

// 11. Home Energy Cost Calculator (multi-utility)
export function calculateHomeEnergyCost(inputs: {
  electricityKwhMonth: number;
  electricityRate: number;
  gasUnitsMonth: number;
  gasRate: number;
  heatingFuelUnitsMonth: number;
  heatingFuelRate: number;
  fixedMonthlyCharges: number;
}) {
  const electricityCost = inputs.electricityKwhMonth * inputs.electricityRate;
  const gasCost = inputs.gasUnitsMonth * inputs.gasRate;
  const heatingCost = inputs.heatingFuelUnitsMonth * inputs.heatingFuelRate;
  const monthlyTotal = electricityCost + gasCost + heatingCost + inputs.fixedMonthlyCharges;
  return {
    electricityCost,
    gasCost,
    heatingCost,
    fixedMonthlyCharges: inputs.fixedMonthlyCharges,
    monthlyTotal,
    annualTotal: monthlyTotal * 12,
  };
}

// 12. Renewable Energy Percentage Calculator
export function calculateRenewablePercentage(
  solarKwh: number,
  windKwh: number,
  hydroKwh: number,
  otherRenewableKwh: number,
  nonRenewableKwh: number
) {
  const renewableTotal = solarKwh + windKwh + hydroKwh + otherRenewableKwh;
  const totalEnergy = renewableTotal + nonRenewableKwh;
  const renewablePct = totalEnergy > 0 ? (renewableTotal / totalEnergy) * 100 : 0;
  const nonRenewablePct = totalEnergy > 0 ? 100 - renewablePct : 0;
  return {
    renewableTotal,
    nonRenewableTotal: nonRenewableKwh,
    totalEnergy,
    renewablePct,
    nonRenewablePct,
  };
}

// 13. Solar Energy Savings Calculator (with user-entered irradiance & tariff)
export function calculateSolarSavings(inputs: {
  systemSizeKw: number;
  peakSunHoursPerDay: number;
  performanceRatio: number; // e.g., 0.78–0.85
  electricityRatePerKwh: number;
  installationCost: number;
  gridFactorKgPerKwh: number;
}) {
  const dailyKwh = inputs.systemSizeKw * inputs.peakSunHoursPerDay * inputs.performanceRatio;
  const monthlyKwh = dailyKwh * 30.4375;
  const annualKwh = dailyKwh * 365;
  const annualSavings = annualKwh * inputs.electricityRatePerKwh;
  const simplePaybackYears = annualSavings > 0 ? inputs.installationCost / annualSavings : 0;
  const annualCo2AvoidedKg = annualKwh * inputs.gridFactorKgPerKwh;
  const savings25Yr = annualSavings * 25;
  return {
    dailyKwh,
    monthlyKwh,
    annualKwh,
    annualSavings,
    simplePaybackYears,
    annualCo2AvoidedKg,
    annualCo2AvoidedTons: annualCo2AvoidedKg / 1000,
    savings25Yr,
  };
}

// 14. Energy Efficiency Calculator
export function calculateEnergyEfficiency(
  usefulEnergyOutput: number,
  totalEnergyInput: number
) {
  const efficiencyPct = totalEnergyInput > 0 ? (usefulEnergyOutput / totalEnergyInput) * 100 : 0;
  const wasteEnergy = Math.max(0, totalEnergyInput - usefulEnergyOutput);
  const wastePct = totalEnergyInput > 0 ? (wasteEnergy / totalEnergyInput) * 100 : 0;
  return {
    efficiencyPct,
    wasteEnergy,
    wastePct,
    exceedsIdeal: usefulEnergyOutput > totalEnergyInput && totalEnergyInput > 0,
  };
}

// 15. LED Energy Savings Calculator
export function calculateLedSavings(inputs: {
  bulbCount: number;
  oldWatts: number;
  ledWatts: number;
  hoursPerDay: number;
  electricityRate: number;
  gridFactorKgPerKwh: number;
}) {
  const oldAnnualKwh = (inputs.bulbCount * inputs.oldWatts * inputs.hoursPerDay * 365) / 1000;
  const ledAnnualKwh = (inputs.bulbCount * inputs.ledWatts * inputs.hoursPerDay * 365) / 1000;
  const kwhSavedPerYear = Math.max(0, oldAnnualKwh - ledAnnualKwh);
  const reductionPct = oldAnnualKwh > 0 ? (kwhSavedPerYear / oldAnnualKwh) * 100 : 0;
  const annualCostSavings = kwhSavedPerYear * inputs.electricityRate;
  const annualCo2SavedKg = kwhSavedPerYear * inputs.gridFactorKgPerKwh;
  return {
    oldAnnualKwh,
    ledAnnualKwh,
    kwhSavedPerYear,
    reductionPct,
    annualCostSavings,
    annualCo2SavedKg,
  };
}

// 16. Household Water Usage Calculator (direct domestic fixtures)
export function calculateHouseholdWaterUsage(inputs: {
  residents: number;
  showersPerPersonDay: number;
  avgShowerMinutes: number;
  showerFlowLpm: number;
  toiletFlushesPerPersonDay: number;
  flushVolumeL: number;
  laundryLoadsWeek: number;
  laundryLitersPerLoad: number;
  dishwasherLoadsWeek: number;
  dishwasherLitersPerLoad: number;
  otherDailyLitersPerPerson: number;
}) {
  const showerDailyL = inputs.residents * inputs.showersPerPersonDay * inputs.avgShowerMinutes * inputs.showerFlowLpm;
  const toiletDailyL = inputs.residents * inputs.toiletFlushesPerPersonDay * inputs.flushVolumeL;
  const laundryDailyL = (inputs.laundryLoadsWeek * inputs.laundryLitersPerLoad) / 7;
  const dishwasherDailyL = (inputs.dishwasherLoadsWeek * inputs.dishwasherLitersPerLoad) / 7;
  const otherDailyL = inputs.residents * inputs.otherDailyLitersPerPerson;
  const totalDailyL = showerDailyL + toiletDailyL + laundryDailyL + dishwasherDailyL + otherDailyL;
  return {
    showerDailyL,
    toiletDailyL,
    laundryDailyL,
    dishwasherDailyL,
    otherDailyL,
    totalDailyL,
    perPersonDailyL: inputs.residents > 0 ? totalDailyL / inputs.residents : totalDailyL,
    monthlyM3: (totalDailyL * 30.4375) / 1000,
    annualLiters: totalDailyL * 365,
    annualUsGallons: totalDailyL * 365 * 0.264172,
  };
}

// 17. Rainwater Harvesting Calculator (annual catchment & tank supply days)
export function calculateRainwaterHarvesting(inputs: {
  roofAreaM2: number;
  annualRainfallMm: number;
  runoffCoefficient: number;
  firstFlushLossPct: number;
  dailyDemandLiters: number;
}) {
  const grossAnnualLiters = inputs.roofAreaM2 * inputs.annualRainfallMm;
  const effectiveFactor = Math.max(0, 1 - inputs.firstFlushLossPct / 100);
  const netAnnualLiters = grossAnnualLiters * inputs.runoffCoefficient * effectiveFactor;
  const averageDailyYieldL = netAnnualLiters / 365;
  const annualDemandL = inputs.dailyDemandLiters * 365;
  const demandCoveragePct = annualDemandL > 0 ? Math.min(100, (netAnnualLiters / annualDemandL) * 100) : 0;
  // Recommended buffer tank for 20 days of dry-spell demand (illustrative planning rule)
  const suggestedTankLiters = inputs.dailyDemandLiters * 20;
  return {
    grossAnnualLiters,
    netAnnualLiters,
    netAnnualM3: netAnnualLiters / 1000,
    netAnnualUsGallons: netAnnualLiters * 0.264172,
    averageDailyYieldL,
    demandCoveragePct,
    suggestedTankLiters,
  };
}

// 18. Water Tank Capacity Calculator (cylindrical & rectangular)
export function calculateWaterTankCapacity(
  shape: 'cylinder' | 'rectangle',
  dim1M: number, // diameter for cylinder, length for rectangle
  dim2M: number, // height for cylinder, width for rectangle
  dim3M: number // ignored for cylinder, height for rectangle
) {
  const volumeM3 =
    shape === 'cylinder'
      ? Math.PI * Math.pow(dim1M / 2, 2) * dim2M
      : dim1M * dim2M * dim3M;
  const liters = volumeM3 * 1000;
  return {
    volumeM3,
    liters,
    usGallons: liters * 0.264172,
    imperialGallons: liters * 0.219969,
    weightKg: liters, // fresh water ~1 kg/L at 4–20°C
  };
}

// 19. Rainfall Unit Converter
export type RainUnit = 'mm' | 'cm' | 'in' | 'm';

export function convertRainfallUnit(value: number, from: RainUnit) {
  let mm = value;
  if (from === 'cm') mm = value * 10;
  else if (from === 'in') mm = value * 25.4;
  else if (from === 'm') mm = value * 1000;

  return {
    mm,
    cm: mm / 10,
    in: mm / 25.4,
    m: mm / 1000,
    litersPerM2: mm,
    litersPerHectare: mm * 10000,
  };
}

// 20. Waste Generation Calculator
export function calculateWasteGeneration(inputs: {
  people: number;
  dailyKgPerPerson: number;
  recycledPct: number;
  compostedPct: number;
}) {
  const dailyTotalKg = inputs.people * inputs.dailyKgPerPerson;
  const recycledShare = Math.min(100, Math.max(0, inputs.recycledPct));
  const compostShare = Math.min(100 - recycledShare, Math.max(0, inputs.compostedPct));
  const landfillShare = Math.max(0, 100 - recycledShare - compostShare);

  const annualTotalKg = dailyTotalKg * 365;
  return {
    dailyTotalKg,
    weeklyTotalKg: dailyTotalKg * 7,
    monthlyTotalKg: dailyTotalKg * 30.4375,
    annualTotalKg,
    annualTons: annualTotalKg / 1000,
    annualRecycledKg: annualTotalKg * (recycledShare / 100),
    annualCompostedKg: annualTotalKg * (compostShare / 100),
    annualLandfillKg: annualTotalKg * (landfillShare / 100),
    landfillShare,
  };
}

// 21. Recycling Savings Estimator (customizable material factors)
export function calculateRecyclingSavings(inputs: {
  paperKgMonth: number;
  plasticKgMonth: number;
  glassKgMonth: number;
  aluminumKgMonth: number;
  paperCo2Factor: number;
  plasticCo2Factor: number;
  glassCo2Factor: number;
  aluminumCo2Factor: number;
}) {
  const paperAnnualKg = inputs.paperKgMonth * 12;
  const plasticAnnualKg = inputs.plasticKgMonth * 12;
  const glassAnnualKg = inputs.glassKgMonth * 12;
  const aluminumAnnualKg = inputs.aluminumKgMonth * 12;

  const totalMassKg = paperAnnualKg + plasticAnnualKg + glassAnnualKg + aluminumAnnualKg;
  const co2SavedKg =
    paperAnnualKg * inputs.paperCo2Factor +
    plasticAnnualKg * inputs.plasticCo2Factor +
    glassAnnualKg * inputs.glassCo2Factor +
    aluminumAnnualKg * inputs.aluminumCo2Factor;

  return {
    paperAnnualKg,
    plasticAnnualKg,
    glassAnnualKg,
    aluminumAnnualKg,
    totalMassKg,
    co2SavedKg,
    co2SavedTons: co2SavedKg / 1000,
  };
}

// 22. Tree Carbon Absorption Estimator (forward growth & maturity uptake)
export function calculateTreeAbsorption(inputs: {
  treeCount: number;
  climateZone: 'tropical' | 'temperate' | 'boreal';
  maturity: 'sapling' | 'growing' | 'mature';
  years: number;
  customAnnualKgPerTree?: number | null;
}) {
  const baseMatureKgYear: Record<'tropical' | 'temperate' | 'boreal', number> = {
    tropical: 25,
    temperate: 21.77,
    boreal: 13.5,
  };
  const maturityMultiplier: Record<'sapling' | 'growing' | 'mature', number> = {
    sapling: 0.25,
    growing: 0.65,
    mature: 1.0,
  };

  const perTreeKgYear =
    inputs.customAnnualKgPerTree && inputs.customAnnualKgPerTree > 0
      ? inputs.customAnnualKgPerTree
      : baseMatureKgYear[inputs.climateZone] * maturityMultiplier[inputs.maturity];

  const annualTotalKg = perTreeKgYear * Math.max(0, inputs.treeCount);
  const cumulativeTotalKg = annualTotalKg * Math.max(0, inputs.years);

  return {
    perTreeKgYear,
    annualTotalKg,
    annualTotalTons: annualTotalKg / 1000,
    cumulativeTotalKg,
    cumulativeTotalTons: cumulativeTotalKg / 1000,
  };
}
