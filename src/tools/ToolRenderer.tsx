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

const TOOL_COMPONENTS: Record<string, React.ComponentType> = {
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
};

export function ToolRenderer({ slug }: { slug: string }) {
  const Component = TOOL_COMPONENTS[slug];
  if (!Component) {
    return (
      <div className="p-6 rounded-xl bg-[#F4FAFA] dark:bg-[#091D27] border border-[#DFEBEB] dark:border-[#1E3F4F] text-sm text-[#556B73] dark:text-[#9BB5BF]">
        This tool module is currently unavailable.
      </div>
    );
  }
  return <Component />;
}
