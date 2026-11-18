import type { WeatherIconKey } from '@/types/weather';

export type WeatherPalette = {
  colors: readonly [string, string, string];
  text: string; muted: string; card: string; border: string; accent: string; dark: boolean;
};
export function getWeatherPalette(condition: WeatherIconKey = 'cloudy', isDay = true): WeatherPalette {
  const dark = !isDay || ['rain', 'storm', 'cloudy', 'fog'].includes(condition);
  const colors: WeatherPalette['colors'] = !isDay ? ['#101B30', '#233754', '#344763']
    : condition === 'storm' ? ['#1D2335', '#394358', '#546175']
    : condition === 'rain' ? ['#253D4E', '#496777', '#718994']
    : condition === 'cloudy' || condition === 'fog' ? ['#354B5B', '#677F8D', '#9AACB2']
    : condition === 'snow' ? ['#C2DCE8', '#E3EEF2', '#F5F7F6']
    : ['#F9DEA0', '#F9EDCF', '#F6F4E9'];
  return { colors, dark, text: dark ? '#F8FAFC' : '#283C49', muted: dark ? '#DAE4EA' : '#57666B',
    card: dark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.52)',
    border: dark ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.80)', accent: dark ? '#BDEAFF' : '#725117' };
}
export const WEATHER_GRADIENT = ['#253D4E', '#496777', '#718994'] as const;
export const WEATHER_GRADIENT_START = { x: 0.1, y: 0 };
export const WEATHER_GRADIENT_END = { x: 0.9, y: 1 };
