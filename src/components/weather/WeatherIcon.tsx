import React from 'react';
import { Ionicons } from '@expo/vector-icons';

type IconConfig = {
  name: keyof typeof Ionicons.glyphMap;
  color: string;
};
const ICONS:Record<string, IconConfig> = {
  sunny: { name: 'sunny', color: '#FFB300' },
  'partly-cloudy': { name: 'partly-sunny-outline', color: '#2F3550' },
  cloudy: { name: 'cloud-outline', color: '#2F3550' },
  rain: { name: 'rainy-outline', color: '#2F3550' },
  storm: { name: 'thunderstorm-outline', color: '#2F3550' },
};
type WeatherIconProps = {
  condition: string;
  size?: number;
};
export default function WeatherIcon({ condition, size = 22 }: WeatherIconProps) {
  const icon = ICONS[condition] ?? ICONS.cloudy;
  return <Ionicons name={icon.name} size={size} color={icon.color} />;
}