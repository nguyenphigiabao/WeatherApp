import type { WeatherIconKey } from '@/types/weather';

// Bảng mã WMO weather_code của Open-Meteo -> tên hiển thị + icon key.
// icon key phải khớp với components/weather/WeatherIcon.
type WeatherInfo = { label: string; icon: WeatherIconKey };

const WEATHER_CODES: Record<number, WeatherInfo> = {
  0: { label: 'Clear', icon: 'sunny' },
  1: { label: 'Mostly Clear', icon: 'sunny' },
  2: { label: 'Partly Cloudy', icon: 'partly-cloudy' },
  3: { label: 'Cloudy', icon: 'cloudy' },
  45: { label: 'Fog', icon: 'cloudy' },
  48: { label: 'Fog', icon: 'cloudy' },
  51: { label: 'Light Drizzle', icon: 'rain' },
  53: { label: 'Drizzle', icon: 'rain' },
  55: { label: 'Heavy Drizzle', icon: 'rain' },
  56: { label: 'Freezing Drizzle', icon: 'rain' },
  57: { label: 'Freezing Drizzle', icon: 'rain' },
  61: { label: 'Light Rain', icon: 'rain' },
  63: { label: 'Rain', icon: 'rain' },
  65: { label: 'Heavy Rain', icon: 'rain' },
  66: { label: 'Freezing Rain', icon: 'rain' },
  67: { label: 'Freezing Rain', icon: 'rain' },
  71: { label: 'Light Snow', icon: 'cloudy' },
  73: { label: 'Snow', icon: 'cloudy' },
  75: { label: 'Heavy Snow', icon: 'cloudy' },
  77: { label: 'Snow Grains', icon: 'cloudy' },
  80: { label: 'Rain Showers', icon: 'rain' },
  81: { label: 'Rain Showers', icon: 'rain' },
  82: { label: 'Violent Rain Showers', icon: 'rain' },
  85: { label: 'Snow Showers', icon: 'cloudy' },
  86: { label: 'Snow Showers', icon: 'cloudy' },
  95: { label: 'Thunderstorm', icon: 'storm' },
  96: { label: 'Thunderstorm', icon: 'storm' },
  99: { label: 'Thunderstorm', icon: 'storm' },
};

const FALLBACK: WeatherInfo = { label: 'Cloudy', icon: 'cloudy' };

export function getWeatherInfo(code: number | null | undefined): WeatherInfo {
  if (code === null || code === undefined) return FALLBACK;
  return WEATHER_CODES[code] ?? FALLBACK;
}