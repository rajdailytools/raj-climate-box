import React from 'react';
import {
  DewPointCalculatorTool,
  HeatIndexCalculatorTool,
  HumidityCalculatorTool,
  LiveWeatherTool,
  RainfallCalculatorTool,
  SevenDayForecastTool,
  TemperatureConverterTool,
  UvIndexCheckerTool,
  WeatherHistoryTool,
  WindChillCalculatorTool,
} from './implementations/WeatherTools';
import {
  ClimateChangeExplorerTool,
  ClimateComparisonTool,
  ClimateDataVisualizerTool,
  GlobalTemperatureTrackerTool,
  SeaLevelRiseExplorerTool,
} from './implementations/ClimateTools';
import {
  CarbonFootprintCalculatorTool,
  HouseholdEnergyCalculatorTool,
  SolarRadiationCalculatorTool,
  TreeCarbonOffsetCalculatorTool,
  WaterFootprintCalculatorTool,
} from './implementations/EnvironmentTools';
import {
  DaylightHoursCalculatorTool,
  PressureConverterTool,
  SunriseSunsetCalculatorTool,
  WeatherUnitConverterTool,
  WindSpeedConverterTool,
} from './implementations/UtilityTools';
import {
  AbsoluteHumidityCalculatorTool,
  CelsiusToFahrenheitTool,
  FahrenheitToCelsiusTool,
  TemperatureDifferenceCalculatorTool,
} from './implementations/TemperatureNewTools';
import {
  BusinessCarbonFootprintTool,
  CarCarbonEmissionsTool,
  DailyTravelEmissionsTool,
  ElectricityCarbonFootprintTool,
  ElectricityUsageCalculatorTool,
  EnergyEfficiencyCalculatorTool,
  FlightCarbonEmissionsTool,
  HomeEnergyCostTool,
  HouseholdCarbonFootprintTool,
  LedEnergySavingsTool,
  RenewableEnergyPercentageTool,
  SolarEnergySavingsTool,
} from './implementations/CarbonEnergyNewTools';
import {
  HouseholdWaterUsageTool,
  RainfallUnitConverterTool,
  RainwaterHarvestingTool,
  RecyclingSavingsTool,
  TreeCarbonAbsorptionTool,
  WasteGenerationTool,
  WaterTankCapacityTool,
} from './implementations/WaterWasteNewTools';
import {
  AirQualityCheckerTool,
  ClimateDataAnalyzerTool,
  FifteenDayForecastTool,
  WeatherAlertCheckerTool,
} from './implementations/AdvancedWeatherTools';

const TOOL_COMPONENTS: Record<string, React.ComponentType> = {
  // Existing 25 preserved tools
  'live-weather': LiveWeatherTool,
  '7-day-weather-forecast': SevenDayForecastTool,
  'temperature-converter': TemperatureConverterTool,
  'humidity-calculator': HumidityCalculatorTool,
  'heat-index-calculator': HeatIndexCalculatorTool,
  'wind-chill-calculator': WindChillCalculatorTool,
  'dew-point-calculator': DewPointCalculatorTool,
  'uv-index-checker': UvIndexCheckerTool,
  'rainfall-calculator': RainfallCalculatorTool,
  'weather-history': WeatherHistoryTool,
  'climate-comparison': ClimateComparisonTool,
  'global-temperature-tracker': GlobalTemperatureTrackerTool,
  'climate-change-explorer': ClimateChangeExplorerTool,
  'sea-level-rise-explorer': SeaLevelRiseExplorerTool,
  'climate-data-visualizer': ClimateDataVisualizerTool,
  'carbon-footprint-calculator': CarbonFootprintCalculatorTool,
  'water-footprint-calculator': WaterFootprintCalculatorTool,
  'energy-calculator': HouseholdEnergyCalculatorTool,
  'solar-radiation-calculator': SolarRadiationCalculatorTool,
  'tree-carbon-offset-calculator': TreeCarbonOffsetCalculatorTool,
  'wind-speed-converter': WindSpeedConverterTool,
  'pressure-converter': PressureConverterTool,
  'sunrise-sunset-calculator': SunriseSunsetCalculatorTool,
  'daylight-hours-calculator': DaylightHoursCalculatorTool,
  'weather-unit-converter': WeatherUnitConverterTool,

  // 24 New tools completing the 36-tool Climate & Environment catalogue
  'celsius-to-fahrenheit': CelsiusToFahrenheitTool,
  'fahrenheit-to-celsius': FahrenheitToCelsiusTool,
  'temperature-difference-calculator': TemperatureDifferenceCalculatorTool,
  'absolute-humidity-calculator': AbsoluteHumidityCalculatorTool,
  'household-carbon-footprint-calculator': HouseholdCarbonFootprintTool,
  'car-carbon-emissions-calculator': CarCarbonEmissionsTool,
  'flight-carbon-emissions-estimator': FlightCarbonEmissionsTool,
  'electricity-carbon-footprint-calculator': ElectricityCarbonFootprintTool,
  'daily-travel-emissions-calculator': DailyTravelEmissionsTool,
  'business-carbon-footprint-estimator': BusinessCarbonFootprintTool,
  'electricity-usage-calculator': () => <ElectricityUsageCalculatorTool mode="usage" />,
  'home-energy-cost-calculator': HomeEnergyCostTool,
  'renewable-energy-percentage-calculator': RenewableEnergyPercentageTool,
  'solar-energy-savings-calculator': SolarEnergySavingsTool,
  'energy-efficiency-calculator': EnergyEfficiencyCalculatorTool,
  'led-energy-savings-calculator': LedEnergySavingsTool,
  'appliance-electricity-cost-calculator': () => <ElectricityUsageCalculatorTool mode="appliance" />,
  'household-water-usage-calculator': HouseholdWaterUsageTool,
  'rainwater-harvesting-calculator': RainwaterHarvestingTool,
  'water-tank-capacity-calculator': WaterTankCapacityTool,
  'rainfall-unit-converter': RainfallUnitConverterTool,
  'waste-generation-calculator': WasteGenerationTool,
  'recycling-savings-estimator': RecyclingSavingsTool,
  'tree-carbon-absorption-estimator': TreeCarbonAbsorptionTool,

  // 4 Advanced Weather, AQI, Alert & Climate Data tools (53 total)
  '15-day-weather-forecast': FifteenDayForecastTool,
  'air-quality-index-checker': AirQualityCheckerTool,
  'weather-alert-checker': WeatherAlertCheckerTool,
  'climate-data-analyzer': ClimateDataAnalyzerTool,
};

export function ToolRenderer({ slug }: { slug: string }) {
  const Component = TOOL_COMPONENTS[slug];
  if (!Component) {
    return (
      <div className="p-6 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm text-[#4A6B5C] dark:text-[#95B3A4]">
        This tool module is currently unavailable.
      </div>
    );
  }
  return <Component />;
}
