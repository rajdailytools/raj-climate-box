import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_LOCATIONS,
  fetchLiveWeather,
  GeoLocation,
  LiveWeatherData,
} from '../services/weatherApi';

export type TempUnit = 'C' | 'F';

export function formatTemp(tempC: number, unit: TempUnit, decimals = 1): string {
  const val = unit === 'F' ? (tempC * 9) / 5 + 32 : tempC;
  return `${val.toFixed(decimals)}°${unit}`;
}

export function formatWind(kmh: number, unit: TempUnit): string {
  if (unit === 'F') {
    return `${(kmh * 0.621371).toFixed(1)} mph`;
  }
  return `${kmh.toFixed(1)} km/h`;
}

export function useWeather(initialLocation: GeoLocation = DEFAULT_LOCATIONS[0]) {
  const [location, setLocation] = useState<GeoLocation>(initialLocation);
  const [weather, setWeather] = useState<LiveWeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<TempUnit>('C');
  const [geoPending, setGeoPending] = useState<boolean>(false);

  const loadWeather = useCallback(async (target: GeoLocation) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchLiveWeather(target);
      setWeather(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to reach live meteorological data service. Please verify your connection and retry.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWeather(location);
  }, [location, loadWeather]);

  const selectLocation = useCallback((next: GeoLocation) => {
    setLocation(next);
  }, []);

  const refresh = useCallback(() => {
    loadWeather(location);
  }, [loadWeather, location]);

  const requestCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your current browser.');
      return;
    }
    setGeoPending(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoPending(false);
        setLocation({
          id: `geo-${pos.coords.latitude.toFixed(2)}-${pos.coords.longitude.toFixed(2)}`,
          name: 'Current Location',
          country: `${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°`,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
      },
      (geoErr) => {
        setGeoPending(false);
        setError(
          geoErr.code === geoErr.PERMISSION_DENIED
            ? 'Location permission was declined. Search any city manually instead.'
            : 'Unable to determine your GPS coordinates. Please search a city manually.'
        );
      },
      { timeout: 8000 }
    );
  }, []);

  return {
    location,
    weather,
    loading,
    error,
    unit,
    setUnit,
    geoPending,
    selectLocation,
    refresh,
    requestCurrentLocation,
  };
}
