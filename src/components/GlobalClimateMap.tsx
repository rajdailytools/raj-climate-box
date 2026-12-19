import React, { useEffect, useMemo, useState } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import { CloudRain, Globe2, RefreshCw, Thermometer, Wind } from 'lucide-react';
import {
  fetchGlobalStationBatch,
  GLOBAL_MAP_STATIONS,
  MapStationReading,
} from '../services/weatherApi';

type MapLayer = 'temperature' | 'wind' | 'precipitation' | 'climate';

const MAP_WIDTH = 960;
const MAP_HEIGHT = 480;

function getTempColor(tempC: number): string {
  if (tempC <= 0) return '#38BDF8';
  if (tempC <= 12) return '#0284C7';
  if (tempC <= 22) return '#84CC16';
  if (tempC <= 30) return '#F5C76B';
  return '#E8834F';
}

function getWindColor(kmh: number): string {
  if (kmh < 12) return '#84CC16';
  if (kmh < 25) return '#0284C7';
  if (kmh < 40) return '#F5C76B';
  return '#E8834F';
}

function getPrecipColor(mm: number, humidity: number): string {
  if (mm > 2) return '#15803D';
  if (mm > 0) return '#0284C7';
  if (humidity > 75) return '#84CC16';
  return '#9DB8A9';
}

function getAnomalyColor(delta: number): string {
  if (delta >= 2.2) return '#E8834F';
  if (delta >= 1.6) return '#F5C76B';
  return '#84CC16';
}

export function GlobalClimateMap() {
  const [layer, setLayer] = useState<MapLayer>('temperature');
  const [stations, setStations] = useState<MapStationReading[]>([]);
  const [loading, setLoading] = useState(true);
  const [liveAvailable, setLiveAvailable] = useState(true);
  const [selectedId, setSelectedId] = useState<string>('st-del');
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);

  const loadStations = async () => {
    setLoading(true);
    try {
      const data = await fetchGlobalStationBatch();
      setStations(data);
      setLiveAvailable(true);
      setFetchedAt(new Date().toISOString());
    } catch {
      setLiveAvailable(false);
      // Fallback strictly to climate reference metadata (never fake live weather)
      setStations(
        GLOBAL_MAP_STATIONS.map((s) => ({
          ...s,
          tempC: NaN,
          windKmh: NaN,
          windDirectionDeg: 0,
          precipitationMm: NaN,
          humidity: NaN,
          weatherCode: 0,
          conditionLabel: 'Live station feed unavailable',
        }))
      );
      setLayer('climate');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStations();
  }, []);

  const { countryPaths, graticulePath, projection } = useMemo(() => {
    const proj = geoNaturalEarth1()
      .scale(175)
      .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2 + 16]);
    const pathGen = geoPath(proj);
    const topo = worldAtlas as unknown as Topology<{ countries: GeometryCollection }>;
    const geo = feature(topo, topo.objects.countries);
    const paths = geo.features.map((f, idx) => ({
      id: String(f.id ?? idx),
      d: pathGen(f) ?? '',
    }));
    const grat = pathGen(geoGraticule10()) ?? '';
    return { countryPaths: paths, graticulePath: grat, projection: proj };
  }, []);

  const selectedStation =
    stations.find((s) => s.id === selectedId) ?? stations[0] ?? null;

  const layers: Array<{ id: MapLayer; label: string; icon: React.ReactNode }> = [
    { id: 'temperature', label: 'Temperature', icon: <Thermometer className="w-3.5 h-3.5" /> },
    { id: 'wind', label: 'Wind Patterns', icon: <Wind className="w-3.5 h-3.5" /> },
    { id: 'precipitation', label: 'Precipitation', icon: <CloudRain className="w-3.5 h-3.5" /> },
    { id: 'climate', label: 'Climate Zones', icon: <Globe2 className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] overflow-hidden">
      {/* Top Bar */}
      <div className="p-5 sm:p-6 border-b border-[#D2E7DC] dark:border-[#214034] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034]">
          {layers.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLayer(item.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                layer === item.id
                  ? 'bg-[#15803D] text-white'
                  : 'text-[#4F6B5D] dark:text-[#9DB8A9] hover:text-[#163326] dark:hover:text-white'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs text-[#4F6B5D] dark:text-[#8AA697]">
          <span>
            {liveAvailable
              ? `18 Global Stations · Open-Meteo Live${fetchedAt ? ` (${new Date(fetchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})` : ''}`
              : 'Live weather offline — displaying regional climate zones'}
          </span>
          <button
            type="button"
            onClick={loadStations}
            aria-label="Refresh global map stations"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D2E7DC] dark:border-[#214034] bg-[#F3FAF6] dark:bg-[#0B1712] text-[#163326] dark:text-[#E8F4ED] hover:border-[#15803D] cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Interactive Map + Station Telemetry Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 p-4 sm:p-5 bg-[#EAF4F5] dark:bg-[#071821] relative">
          <svg
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            role="img"
            aria-label="Interactive Global Weather and Climate Observation Map"
            className="w-full h-auto block select-none"
          >
            {/* Ocean backdrop */}
            <rect width={MAP_WIDTH} height={MAP_HEIGHT} rx="12" className="fill-[#DFEFF1] dark:fill-[#0B1712]" />

            {/* Lat/Lon graticule */}
            <path
              d={graticulePath}
              fill="none"
              className="stroke-[#15803D]/15 dark:stroke-[#84CC16]/12"
              strokeWidth={0.7}
            />

            {/* World land polygons */}
            <g>
              {countryPaths.map((c) => (
                <path
                  key={c.id}
                  d={c.d}
                  className="fill-[#CBE3E4] dark:fill-[#133342] stroke-[#F3FAF6] dark:stroke-[#0B1712]"
                  strokeWidth={0.6}
                />
              ))}
            </g>

            {/* Interactive station markers */}
            {stations.map((st) => {
              const projected = projection([st.longitude, st.latitude]);
              if (!projected) return null;
              const [x, y] = projected;
              const isSelected = selectedStation?.id === st.id;

              let markerColor = '#0284C7';
              let valueLabel = '';
              if (layer === 'temperature' && !Number.isNaN(st.tempC)) {
                markerColor = getTempColor(st.tempC);
                valueLabel = `${Math.round(st.tempC)}°`;
              } else if (layer === 'wind' && !Number.isNaN(st.windKmh)) {
                markerColor = getWindColor(st.windKmh);
                valueLabel = `${Math.round(st.windKmh)}`;
              } else if (layer === 'precipitation' && !Number.isNaN(st.precipitationMm)) {
                markerColor = getPrecipColor(st.precipitationMm, st.humidity);
                valueLabel = `${st.precipitationMm}mm`;
              } else {
                markerColor = getAnomalyColor(st.anomalyRefC);
                valueLabel = `+${st.anomalyRefC.toFixed(1)}°`;
              }

              return (
                <g
                  key={st.id}
                  transform={`translate(${x}, ${y})`}
                  onClick={() => setSelectedId(st.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(st.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${st.name}, ${st.country}`}
                  className="cursor-pointer focus:outline-none"
                >
                  {isSelected && (
                    <circle r={16} fill={markerColor} fillOpacity={0.22} stroke={markerColor} strokeWidth={1.5} />
                  )}
                  <circle
                    r={isSelected ? 8 : 6}
                    fill={markerColor}
                    className="stroke-[#0B1712] dark:stroke-[#E8F4ED]"
                    strokeWidth={isSelected ? 2 : 1.2}
                  />
                  {layer === 'wind' && !Number.isNaN(st.windKmh) && (
                    <g transform={`rotate(${st.windDirectionDeg})`}>
                      <line x1="0" y1="-9" x2="0" y2="-18" stroke="#F5C76B" strokeWidth="1.8" strokeLinecap="round" />
                    </g>
                  )}
                  <text
                    y={-11}
                    textAnchor="middle"
                    className="fill-[#163326] dark:fill-[#E8F4ED] text-[10px] font-bold font-mono pointer-events-none"
                  >
                    {valueLabel}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Compact Scale Legend */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4F6B5D] dark:text-[#9DB8A9]">
            <span>Click any global station marker to inspect telemetry.</span>
            <div className="flex items-center gap-3 font-data">
              {layer === 'temperature' && (
                <>
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#38BDF8]" /> ≤0°C</span>
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#0284C7]" /> 1–12°C</span>
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#84CC16]" /> 13–22°C</span>
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#F5C76B]" /> 23–30°C</span>
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#E8834F]" /> &gt;30°C</span>
                </>
              )}
              {layer === 'wind' && (
                <>
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#84CC16]" /> Calm &lt;12 km/h</span>
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#0284C7]" /> Breeze 12–25</span>
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#F5C76B]" /> Strong 25–40</span>
                </>
              )}
              {layer === 'precipitation' && (
                <>
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#9DB8A9]" /> Dry</span>
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#84CC16]" /> Humid (&gt;75%)</span>
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#15803D]" /> Active Rain</span>
                </>
              )}
              {layer === 'climate' && (
                <>
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#84CC16]" /> +1.0–1.5°C</span>
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#F5C76B]" /> +1.6–2.1°C</span>
                  <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#E8834F]" /> Arctic Ampl. ≥2.2°C</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Selected Station Detail Panel */}
        <div className="lg:col-span-4 p-5 sm:p-6 border-t lg:border-t-0 lg:border-l border-[#D2E7DC] dark:border-[#214034] flex flex-col justify-between gap-5">
          {selectedStation ? (
            <div className="space-y-4">
              <div>
                <p className="text-xs font-medium text-[#4F6B5D] dark:text-[#8AA697]">
                  {selectedStation.region} · {selectedStation.latitude.toFixed(2)}°, {selectedStation.longitude.toFixed(2)}°
                </p>
                <h3 className="text-xl font-bold text-[#163326] dark:text-[#E8F4ED] mt-1">
                  {selectedStation.name}, {selectedStation.country}
                </h3>
                <p className="text-sm text-[#15803D] dark:text-[#84CC16] font-medium mt-0.5">
                  {selectedStation.conditionLabel}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#E5F0F0] dark:border-[#1B352A]">
                  <span className="text-xs text-[#4F6B5D] dark:text-[#8AA697] block">Live Temp</span>
                  <span className="text-xl font-bold font-data text-[#163326] dark:text-[#E8F4ED]">
                    {Number.isNaN(selectedStation.tempC) ? 'N/A' : `${selectedStation.tempC.toFixed(1)} °C`}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#E5F0F0] dark:border-[#1B352A]">
                  <span className="text-xs text-[#4F6B5D] dark:text-[#8AA697] block">Wind Velocity</span>
                  <span className="text-xl font-bold font-data text-[#163326] dark:text-[#E8F4ED]">
                    {Number.isNaN(selectedStation.windKmh) ? 'N/A' : `${selectedStation.windKmh.toFixed(1)} km/h`}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#E5F0F0] dark:border-[#1B352A]">
                  <span className="text-xs text-[#4F6B5D] dark:text-[#8AA697] block">Humidity</span>
                  <span className="text-xl font-bold font-data text-[#163326] dark:text-[#E8F4ED]">
                    {Number.isNaN(selectedStation.humidity) ? 'N/A' : `${selectedStation.humidity}%`}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#E5F0F0] dark:border-[#1B352A]">
                  <span className="text-xs text-[#4F6B5D] dark:text-[#8AA697] block">Precipitation</span>
                  <span className="text-xl font-bold font-data text-[#163326] dark:text-[#E8F4ED]">
                    {Number.isNaN(selectedStation.precipitationMm) ? 'N/A' : `${selectedStation.precipitationMm} mm`}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E3F0E8] dark:border-[#1B352A] space-y-2 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-[#4F6B5D] dark:text-[#8AA697]">Köppen Zone</span>
                  <span className="font-semibold text-[#163326] dark:text-[#E8F4ED] text-right">{selectedStation.climateZone}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#4F6B5D] dark:text-[#8AA697]">Regional Warming Ref.</span>
                  <span className="font-data font-semibold text-[#15803D] dark:text-[#F5C76B]">
                    +{selectedStation.anomalyRefC.toFixed(1)} °C vs pre-industrial
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-sm text-[#4F6B5D] dark:text-[#9DB8A9]">Loading global station telemetry...</div>
          )}

          <p className="text-[11px] leading-relaxed text-[#4F6B5D] dark:text-[#8AA697] pt-3 border-t border-[#E3F0E8] dark:border-[#1B352A]">
            Live temperature, wind, and rain readings come from Open-Meteo real-time runs. Regional warming figures are historical climatological reference estimates illustrating polar amplification.
          </p>
        </div>
      </div>
    </div>
  );
}
