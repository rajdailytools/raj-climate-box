// Verified scientific meteorological, astronomical, and environmental formulas.
// All calculators clearly distinguish physical equations from empirical estimates.

// 1. Temperature Converter
export type TempScale = 'C' | 'F' | 'K' | 'R';

export function convertTemperature(value: number, from: TempScale) {
  let celsius = value;
  if (from === 'F') celsius = ((value - 32) * 5) / 9;
  else if (from === 'K') celsius = value - 273.15;
  else if (from === 'R') celsius = ((value - 491.67) * 5) / 9;

  return {
    C: celsius,
    F: (celsius * 9) / 5 + 32,
    K: celsius + 273.15,
    R: ((celsius + 273.15) * 9) / 5,
  };
}

// 2. Dew Point & Humidity (Magnus-Tetens / Alduchov-Eskridge constants: a=17.625, b=243.04°C)
const MAGNUS_A = 17.625;
const MAGNUS_B = 243.04;

export function saturationVaporPressureHpa(tempC: number): number {
  return 6.1094 * Math.exp((MAGNUS_A * tempC) / (MAGNUS_B + tempC));
}

export function calculateDewPoint(tempC: number, relativeHumidityPct: number) {
  const rh = Math.min(100, Math.max(1, relativeHumidityPct));
  const gamma = Math.log(rh / 100) + (MAGNUS_A * tempC) / (MAGNUS_B + tempC);
  const dewPointC = (MAGNUS_B * gamma) / (MAGNUS_A - gamma);

  let comfort = 'Comfortable';
  if (dewPointC < 10) comfort = 'Dry and crisp';
  else if (dewPointC < 16) comfort = 'Comfortable';
  else if (dewPointC < 18) comfort = 'Slightly humid';
  else if (dewPointC < 21) comfort = 'Humid and muggy';
  else if (dewPointC < 24) comfort = 'Oppressive';
  else comfort = 'Severely oppressive';

  return {
    dewPointC,
    dewPointF: (dewPointC * 9) / 5 + 32,
    spreadC: tempC - dewPointC,
    comfort,
  };
}

export function calculateHumidityMetrics(tempC: number, dewPointC: number) {
  const safeDew = Math.min(dewPointC, tempC);
  const es = saturationVaporPressureHpa(tempC); // hPa
  const ea = saturationVaporPressureHpa(safeDew); // hPa
  const relativeHumidity = Math.min(100, Math.max(0, (ea / es) * 100));
  // Absolute humidity in g/m³: (ea * 100 Pa) / (Rv * T_K) * 1000, Rv = 461.5 J/(kg·K)
  const absoluteHumidityGm3 = ((ea * 100) / (461.5 * (tempC + 273.15))) * 1000;
  const vpdKpa = (es - ea) / 10;

  return {
    relativeHumidity,
    saturationVaporPressureHpa: es,
    actualVaporPressureHpa: ea,
    absoluteHumidityGm3,
    vaporPressureDeficitKpa: vpdKpa,
  };
}

// 3. Heat Index (NOAA NWS Rothfusz Regression)
export function calculateHeatIndex(tempC: number, relativeHumidityPct: number) {
  const T = (tempC * 9) / 5 + 32; // Fahrenheit
  const RH = Math.min(100, Math.max(0, relativeHumidityPct));

  // Steadman simple formula check first
  let hiF = 0.5 * (T + 61.0 + (T - 68.0) * 1.2 + RH * 0.094);

  if ((hiF + T) / 2 >= 80) {
    hiF =
      -42.379 +
      2.04901523 * T +
      10.14333127 * RH -
      0.22475541 * T * RH -
      0.00683783 * T * T -
      0.05481717 * RH * RH +
      0.00122874 * T * T * RH +
      0.00085282 * T * RH * RH -
      0.00000199 * T * T * RH * RH;

    if (RH < 13 && T >= 80 && T <= 112) {
      hiF -= ((13 - RH) / 4) * Math.sqrt((17 - Math.abs(T - 95)) / 17);
    } else if (RH > 85 && T >= 80 && T <= 87) {
      hiF += ((RH - 85) / 10) * ((87 - T) / 5);
    }
  }

  const hiC = ((hiF - 32) * 5) / 9;

  let riskLevel: 'Normal' | 'Caution' | 'Extreme Caution' | 'Danger' | 'Extreme Danger' = 'Normal';
  let guidance = 'Heat stress risk is low for most people.';
  if (hiC >= 52) {
    riskLevel = 'Extreme Danger';
    guidance = 'Heat stroke is highly likely with continued exposure. Seek cooled shelter immediately.';
  } else if (hiC >= 40) {
    riskLevel = 'Danger';
    guidance = 'Heat cramps and heat exhaustion are likely; heat stroke is possible with prolonged activity.';
  } else if (hiC >= 32) {
    riskLevel = 'Extreme Caution';
    guidance = 'Heat exhaustion and cramps are possible with prolonged outdoor exertion.';
  } else if (hiC >= 27) {
    riskLevel = 'Caution';
    guidance = 'Fatigue is possible with prolonged sun exposure and physical activity.';
  }

  return {
    heatIndexC: hiC,
    heatIndexF: hiF,
    validRange: T >= 80 && RH >= 40,
    riskLevel,
    guidance,
  };
}

// 4. Wind Chill (NWS & Environment Canada standard equation)
export function calculateWindChill(tempC: number, windSpeedKmh: number) {
  const validRange = tempC <= 10 && windSpeedKmh >= 4.8;
  const wcC = validRange
    ? 13.12 +
      0.6215 * tempC -
      11.37 * Math.pow(windSpeedKmh, 0.16) +
      0.3965 * tempC * Math.pow(windSpeedKmh, 0.16)
    : tempC;
  const wcF = (wcC * 9) / 5 + 32;

  let frostbiteRisk = 'Low risk';
  if (wcC <= -48) frostbiteRisk = 'Severe danger — exposed skin can freeze in under 5 minutes';
  else if (wcC <= -35) frostbiteRisk = 'High danger — frostbite possible in 5–10 minutes';
  else if (wcC <= -27) frostbiteRisk = 'Moderate danger — frostbite possible in 10–30 minutes';
  else if (wcC <= -10) frostbiteRisk = 'Cold stress — dress in insulated windproof layers';

  return {
    windChillC: wcC,
    windChillF: wcF,
    validRange,
    frostbiteRisk,
  };
}

// 5. UV Index classification (WHO Global Solar UV Index)
export function classifyUvIndex(uv: number) {
  if (uv < 3) {
    return {
      category: 'Low',
      color: 'text-emerald-700 dark:text-emerald-400',
      spf: 'SPF 15+ if outdoors for extended periods',
      guidance: 'Minimal protection required for normal activity. Sunglasses recommended on bright days.',
      burnWindowMinutes: '60+ min (fair skin baseline estimate)',
    };
  }
  if (uv < 6) {
    return {
      category: 'Moderate',
      color: 'text-amber-700 dark:text-amber-400',
      spf: 'SPF 30+ broad-spectrum sunscreen',
      guidance: 'Seek shade near midday, wear UV-blocking sunglasses and a wide-brim hat.',
      burnWindowMinutes: '30–45 min (fair skin baseline estimate)',
    };
  }
  if (uv < 8) {
    return {
      category: 'High',
      color: 'text-orange-700 dark:text-orange-400',
      spf: 'SPF 30–50+ reapplied every 2 hours',
      guidance: 'Reduce direct sun exposure between 10:00 and 16:00. Protective clothing advised.',
      burnWindowMinutes: '20–30 min (fair skin baseline estimate)',
    };
  }
  if (uv < 11) {
    return {
      category: 'Very High',
      color: 'text-rose-700 dark:text-rose-400',
      spf: 'SPF 50+ broad-spectrum sunscreen',
      guidance: 'Extra precautions required; unprotected skin can burn quickly. Seek shade at peak hours.',
      burnWindowMinutes: '10–20 min (fair skin baseline estimate)',
    };
  }
  return {
    category: 'Extreme',
    color: 'text-fuchsia-700 dark:text-fuchsia-400',
    spf: 'SPF 50+ plus full UV protective cover',
    guidance: 'Avoid direct midday sun exposure whenever possible. Unprotected skin burns within minutes.',
    burnWindowMinutes: 'Under 10 min (fair skin baseline estimate)',
  };
}

// 6. Rainfall Volume & Catchment Calculator
export function calculateRainfallVolume(
  rainfallMm: number,
  areaSqM: number,
  runoffCoefficient = 0.85
) {
  const grossLiters = rainfallMm * areaSqM; // 1 mm over 1 m² = 1 liter
  const collectibleLiters = grossLiters * runoffCoefficient;
  return {
    grossLiters,
    collectibleLiters,
    cubicMeters: collectibleLiters / 1000,
    usGallons: collectibleLiters * 0.264172,
    weightKg: collectibleLiters,
    rainfallInches: rainfallMm / 25.4,
  };
}

// 7. Wind Speed Converter & Beaufort Scale
export type WindUnit = 'kmh' | 'ms' | 'mph' | 'kt' | 'fts';

export function convertWindSpeed(value: number, from: WindUnit) {
  let ms = value;
  if (from === 'kmh') ms = value / 3.6;
  else if (from === 'mph') ms = value * 0.44704;
  else if (from === 'kt') ms = value * 0.514444;
  else if (from === 'fts') ms = value * 0.3048;

  const kmh = ms * 3.6;
  const mph = ms / 0.44704;
  const kt = ms / 0.514444;
  const fts = ms / 0.3048;

  const beaufortThresholds = [
    { b: 0, max: 0.5, label: 'Calm' },
    { b: 1, max: 1.5, label: 'Light air' },
    { b: 2, max: 3.3, label: 'Light breeze' },
    { b: 3, max: 5.5, label: 'Gentle breeze' },
    { b: 4, max: 7.9, label: 'Moderate breeze' },
    { b: 5, max: 10.7, label: 'Fresh breeze' },
    { b: 6, max: 13.8, label: 'Strong breeze' },
    { b: 7, max: 17.1, label: 'Near gale' },
    { b: 8, max: 20.7, label: 'Gale' },
    { b: 9, max: 24.4, label: 'Strong gale' },
    { b: 10, max: 28.4, label: 'Storm' },
    { b: 11, max: 32.6, label: 'Violent storm' },
  ];
  const found = beaufortThresholds.find((t) => ms <= t.max) ?? { b: 12, label: 'Hurricane force' };

  return { ms, kmh, mph, kt, fts, beaufortNumber: found.b, beaufortLabel: found.label };
}

// 8. Atmospheric Pressure Converter + ISA Barometric Altitude Estimate
export type PressureUnit = 'hpa' | 'kpa' | 'atm' | 'bar' | 'mmhg' | 'inhg' | 'psi';

export function convertPressure(value: number, from: PressureUnit) {
  let hpa = value;
  if (from === 'kpa') hpa = value * 10;
  else if (from === 'atm') hpa = value * 1013.25;
  else if (from === 'bar') hpa = value * 1000;
  else if (from === 'mmhg') hpa = value * 1.33322387415;
  else if (from === 'inhg') hpa = value * 33.8638866667;
  else if (from === 'psi') hpa = value * 68.9475729317;

  // International Standard Atmosphere (ISA) pressure altitude estimate (m)
  const pressureAltitudeM = hpa > 0 ? 44330 * (1 - Math.pow(hpa / 1013.25, 0.190295)) : 0;

  return {
    hpa,
    kpa: hpa / 10,
    atm: hpa / 1013.25,
    bar: hpa / 1000,
    mmhg: hpa / 1.33322387415,
    inhg: hpa / 33.8638866667,
    psi: hpa / 68.9475729317,
    pressureAltitudeM,
  };
}

// 9. NOAA Astronomical Sunrise, Sunset, Solar Noon & Daylight Hours Calculator
function degToRad(d: number) {
  return (d * Math.PI) / 180;
}
function radToDeg(r: number) {
  return (r * 180) / Math.PI;
}

export function calculateSolarTimes(
  latitude: number,
  longitude: number,
  dateStr: string,
  utcOffsetHours: number
) {
  const parts = dateStr.split('-').map(Number);
  const year = parts[0] || 2026;
  const month = parts[1] || 6;
  const day = parts[2] || 21;

  const dateUtc = Date.UTC(year, month - 1, day);
  const startOfYear = Date.UTC(year, 0, 1);
  const dayOfYear = Math.floor((dateUtc - startOfYear) / 86400000) + 1;

  // Fractional year gamma (radians)
  const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1);

  // Equation of time (minutes)
  const eqTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));

  // Solar declination angle (radians)
  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  const latRad = degToRad(latitude);
  const zenithRad = degToRad(90.833); // Official sunrise/sunset accounting for refraction & solar radius
  const cosHa =
    Math.cos(zenithRad) / (Math.cos(latRad) * Math.cos(decl)) - Math.tan(latRad) * Math.tan(decl);

  const solarNoonMin = 720 - 4 * longitude - eqTime + utcOffsetHours * 60;

  if (cosHa > 1) {
    return {
      status: 'polar-night' as const,
      sunriseFormatted: 'No sunrise (Polar night)',
      sunsetFormatted: 'No sunset (Polar night)',
      solarNoonFormatted: formatMinutesAsClock(solarNoonMin),
      daylightHours: 0,
      daylightFormatted: '0h 00m',
      declinationDeg: radToDeg(decl),
      maxSolarElevationDeg: Math.max(0, 90 - Math.abs(latitude - radToDeg(decl))),
      dayOfYear,
    };
  }
  if (cosHa < -1) {
    return {
      status: 'midnight-sun' as const,
      sunriseFormatted: 'Continuous daylight (Midnight sun)',
      sunsetFormatted: 'Continuous daylight (Midnight sun)',
      solarNoonFormatted: formatMinutesAsClock(solarNoonMin),
      daylightHours: 24,
      daylightFormatted: '24h 00m',
      declinationDeg: radToDeg(decl),
      maxSolarElevationDeg: 90 - Math.abs(latitude - radToDeg(decl)),
      dayOfYear,
    };
  }

  const haDeg = radToDeg(Math.acos(cosHa));
  const sunriseMin = solarNoonMin - 4 * haDeg;
  const sunsetMin = solarNoonMin + 4 * haDeg;
  const daylightMin = 8 * haDeg;
  const hrs = Math.floor(daylightMin / 60);
  const mins = Math.round(daylightMin % 60);

  return {
    status: 'normal' as const,
    sunriseFormatted: formatMinutesAsClock(sunriseMin),
    sunsetFormatted: formatMinutesAsClock(sunsetMin),
    solarNoonFormatted: formatMinutesAsClock(solarNoonMin),
    daylightHours: daylightMin / 60,
    daylightFormatted: `${hrs}h ${String(mins).padStart(2, '0')}m`,
    declinationDeg: radToDeg(decl),
    maxSolarElevationDeg: 90 - Math.abs(latitude - radToDeg(decl)),
    dayOfYear,
  };
}

function formatMinutesAsClock(totalMinutes: number): string {
  const normalized = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

// 10. Solar Radiation & Clear-Sky Insolation Estimator (Spencer / Bird-style clear-sky model)
export function calculateSolarRadiation(
  latitude: number,
  dayOfYear: number,
  cloudCoverPct: number,
  panelAreaM2: number,
  panelEfficiencyPct: number
) {
  const solarConstant = 1361; // W/m² (TSI)
  const b = (2 * Math.PI * (dayOfYear - 1)) / 365;
  const eccentricityFactor = 1.00011 + 0.034221 * Math.cos(b) + 0.00128 * Math.sin(b);
  const declRad = degToRad(23.45 * Math.sin(degToRad((360 / 365) * (284 + dayOfYear))));
  const latRad = degToRad(latitude);

  // Sunrise hour angle
  const tanProduct = -Math.tan(latRad) * Math.tan(declRad);
  const ws = tanProduct >= 1 ? 0 : tanProduct <= -1 ? Math.PI : Math.acos(tanProduct);

  // Daily extraterrestrial horizontal radiation H0 (kWh/m²/day)
  const h0Mj =
    ((24 * 3600) / Math.PI) *
    (solarConstant / 1e6) *
    eccentricityFactor *
    (Math.cos(latRad) * Math.cos(declRad) * Math.sin(ws) + ws * Math.sin(latRad) * Math.sin(declRad));
  const h0Kwh = Math.max(0, h0Mj / 3.6);

  // Clear-sky transmittance (~0.75) adjusted by Kasten-Czeplak cloud attenuation: 1 - 0.75 * (cloudFraction^3.4)
  const cloudFrac = Math.min(1, Math.max(0, cloudCoverPct / 100));
  const cloudFactor = 1 - 0.75 * Math.pow(cloudFrac, 3.4);
  const surfaceKwhM2Day = h0Kwh * 0.75 * cloudFactor;

  // Peak solar noon irradiance estimate (W/m²)
  const noonElevationRad = Math.max(0, Math.PI / 2 - Math.abs(latRad - declRad));
  const sinAlpha = Math.sin(noonElevationRad);
  const airMass = sinAlpha > 0.05 ? 1 / sinAlpha : 20;
  const peakClearSkyWm2 = sinAlpha > 0 ? solarConstant * eccentricityFactor * Math.pow(0.7, Math.pow(airMass, 0.678)) * sinAlpha : 0;
  const peakSurfaceWm2 = peakClearSkyWm2 * cloudFactor;

  const estimatedPvKwhDay = surfaceKwhM2Day * panelAreaM2 * (panelEfficiencyPct / 100) * 0.82; // 0.82 system performance ratio

  return {
    extraterrestrialKwhM2: h0Kwh,
    surfaceInsolationKwhM2: surfaceKwhM2Day,
    surfaceMjM2: surfaceKwhM2Day * 3.6,
    peakIrradianceWm2: peakSurfaceWm2,
    estimatedPvKwhDay,
    estimatedPvKwhMonth: estimatedPvKwhDay * 30,
  };
}

// 11. Environmental Calculators (clearly marked estimates using EPA/IEA/DEFRA/WFN reference factors)
export interface CarbonInputs {
  electricityKwhMonth: number;
  gridIntensityKgPerKwh: number; // e.g., Global avg ~0.44, US ~0.39, EU ~0.25, India ~0.71
  carKmWeek: number;
  fuelEfficiencyLPer100Km: number;
  shortFlightsPerYear: number;
  longFlightsPerYear: number;
  dietType: 'vegan' | 'vegetarian' | 'balanced' | 'high-meat';
}

export function calculateCarbonFootprint(inputs: CarbonInputs) {
  const electricityTons = (inputs.electricityKwhMonth * 12 * inputs.gridIntensityKgPerKwh) / 1000;
  // Gasoline emits ~2.31 kg CO2 per liter combusted
  const annualLiters = (inputs.carKmWeek * 52 * inputs.fuelEfficiencyLPer100Km) / 100;
  const transportTons = (annualLiters * 2.31) / 1000;
  const flightsTons = inputs.shortFlightsPerYear * 0.25 + inputs.longFlightsPerYear * 1.1;

  const dietFactors: Record<CarbonInputs['dietType'], number> = {
    vegan: 1.5,
    vegetarian: 1.7,
    balanced: 2.5,
    'high-meat': 3.3,
  };
  const dietTons = dietFactors[inputs.dietType];
  const totalTons = electricityTons + transportTons + flightsTons + dietTons;

  return {
    electricityTons,
    transportTons,
    flightsTons,
    dietTons,
    totalTons,
    worldAverageTons: 4.7,
    treesToOffsetPerYear: Math.ceil((totalTons * 1000) / 21.77),
  };
}

export interface WaterInputs {
  showerMinutesDay: number;
  laundryLoadsWeek: number;
  dishwasherLoadsWeek: number;
  dietType: 'plant-based' | 'vegetarian' | 'average' | 'meat-heavy';
  householdSize: number;
}

export function calculateWaterFootprint(inputs: WaterInputs) {
  const directShowerLitersDay = inputs.showerMinutesDay * 9.5; // Standard showerhead ~9.5 L/min
  const directAppliancesLitersDay = (inputs.laundryLoadsWeek * 65 + inputs.dishwasherLoadsWeek * 15) / 7;
  const directBaselineLitersDay = 55; // Drinking, cooking, sanitation baseline
  const directPerPersonDay = directShowerLitersDay + directAppliancesLitersDay + directBaselineLitersDay;

  // Virtual water embedded in daily food consumption (Water Footprint Network estimates)
  const dietVirtualWaterLitersDay: Record<WaterInputs['dietType'], number> = {
    'plant-based': 1850,
    vegetarian: 2450,
    average: 3400,
    'meat-heavy': 4650,
  };
  const virtualPerPersonDay = dietVirtualWaterLitersDay[inputs.dietType];
  const totalPerPersonDay = directPerPersonDay + virtualPerPersonDay;
  const householdAnnualM3 = (totalPerPersonDay * inputs.householdSize * 365) / 1000;

  return {
    directPerPersonDay,
    virtualPerPersonDay,
    totalPerPersonDay,
    annualPerPersonM3: (totalPerPersonDay * 365) / 1000,
    householdAnnualM3,
  };
}

export interface EnergyInputs {
  hvacKw: number;
  hvacHoursDay: number;
  appliancesKwhDay: number;
  lightingWatts: number;
  lightingHoursDay: number;
  electricityRatePerKwh: number;
  gridEmissionKgPerKwh: number;
}

export function calculateHouseholdEnergy(inputs: EnergyInputs) {
  const hvacKwhMonth = inputs.hvacKw * inputs.hvacHoursDay * 30;
  const appliancesKwhMonth = inputs.appliancesKwhDay * 30;
  const lightingKwhMonth = (inputs.lightingWatts / 1000) * inputs.lightingHoursDay * 30;
  const totalKwhMonth = hvacKwhMonth + appliancesKwhMonth + lightingKwhMonth;
  const annualKwh = totalKwhMonth * 12;
  const monthlyCost = totalKwhMonth * inputs.electricityRatePerKwh;
  const annualCo2Kg = annualKwh * inputs.gridEmissionKgPerKwh;

  return {
    hvacKwhMonth,
    appliancesKwhMonth,
    lightingKwhMonth,
    totalKwhMonth,
    annualKwh,
    monthlyCost,
    annualCost: monthlyCost * 12,
    annualCo2Kg,
  };
}

export function calculateTreeCarbonOffset(
  annualCo2Tons: number,
  climateZone: 'tropical' | 'temperate' | 'boreal',
  yearsHorizon: number
) {
  // Approximate annual CO2 uptake per mature tree (kg CO2/yr) based on USFS / IPCC forestry ranges
  const rateKgPerTreeYear: Record<'tropical' | 'temperate' | 'boreal', number> = {
    tropical: 25.0,
    temperate: 21.77,
    boreal: 13.5,
  };
  const rate = rateKgPerTreeYear[climateZone];
  const annualKg = annualCo2Tons * 1000;
  const treesForAnnualOffset = Math.ceil(annualKg / rate);
  const totalCo2OverHorizonTons = annualCo2Tons * yearsHorizon;
  // Accounting for typical 15% sapling mortality buffer
  const recommendedPlantingWithBuffer = Math.ceil(treesForAnnualOffset * 1.15);

  return {
    rateKgPerTreeYear: rate,
    treesForAnnualOffset,
    recommendedPlantingWithBuffer,
    totalCo2OverHorizonTons,
    estimatedLandAreaHectares: Number((recommendedPlantingWithBuffer / 1100).toFixed(2)), // ~1,100 trees/ha standard density
  };
}
