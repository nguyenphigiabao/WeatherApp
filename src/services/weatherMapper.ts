import type { HourlyItem, OpenMeteoResponse, WeatherData } from '@/types/weather';
import { getWeatherInfo } from '@/services/weatherCodeMap';
import { calculateNewStiffnessToMatchDuration } from 'react-native-reanimated/lib/typescript/animation/spring';

const MONTHS = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];




type LocalTime = { month: number, day: number; hour: number; minute: number };

function parseLocalTime(iso: string): LocalTime | null {
    const m = /^\d{4}-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(iso);
    if(!m) return null;
    return {
        month: Number(m[1]),
        day: Number(m[2]),
        hour: Number(m[3]),
        minute: Number(m[4]),
    };
}

const pad = (n:number) => (n < 10 ? `0${n}` : `${n}`);

function formatHourLabel(iso: string): string {
  const t = parseLocalTime(iso);
  if (!t) return '--';
  const period = t.hour >= 12 ? 'PM' : 'AM';
  const hour12 = t.hour % 12 === 0 ? 12 : t.hour % 12;
  return `${pad(hour12)} ${period}`;
}
 
// "2026-11-08T15:46" -> "Today, Nov 8 15:46"
function formatUpdatedAt(iso: string): string {
  const t = parseLocalTime(iso);
  if (!t) return 'Today';
  return `Today, ${MONTHS[t.month - 1]} ${t.day} ${t.hour}:${pad(t.minute)}`;
}
 
function formatNumber(value: number | null | undefined, digits: number): string {
  return typeof value === 'number' && Number.isFinite(value)
    ? value.toFixed(digits)
    : '--';
}
 
function windDescription(speedKmh: number): string {
  if (speedKmh < 2) return 'Calm right now';
  if (speedKmh < 12) return 'Light breeze now';
  if (speedKmh < 20) return 'Gentle breeze now';
  if (speedKmh < 30) return 'Moderate breeze now';
  return 'Strong wind right now';
}
 
function uvDescription(uv: number | null | undefined): string {
  if (typeof uv !== 'number' || !Number.isFinite(uv)) return 'UV data unavailable';
  if (uv < 3) return 'Low sunburn risk today';
  if (uv < 6) return 'Moderate sunburn risk today';
  if (uv < 8) return 'High sunburn risk today';
  if (uv < 11) return 'Very high sunburn risk today';
  return 'Extreme sunburn risk today';
}
 
// Vị trí giờ hiện tại trong hourly.time: so sánh chuỗi ISO cùng múi giờ địa phương
// (cùng định dạng nên so sánh từ điển = so sánh thời gian).
function findCurrentHourIndex(times: string[], currentTime: string): number {
  let index = 0;
  for (let i = 0; i < times.length; i++) {
    if (times[i] <= currentTime) index = i;
    else break;
  }
  return index;
}
 
// Giờ sắp tới (trong 24 giờ) có khả năng mưa >= 30%.
function findRainChance(
  times: string[],
  probabilities: (number | null)[] | undefined,
  fromIndex: number
): { time: string; label: string } {
  if (probabilities) {
    const last = Math.min(fromIndex + 24, times.length);
    for (let i = fromIndex; i < last; i++) {
      const p = probabilities[i];
      if (typeof p === 'number' && p >= 30) {
        return { time: formatHourLabel(times[i]), label: `${p}% chance of rain` };
      }
    }
  }
  return { time: 'Today', label: 'No rain expected' };
}
 
export function mapWeatherData(
  data: OpenMeteoResponse,
  locationName: string
): WeatherData {
  const { current, hourly, daily } = data;
 
  const currentIndex = findCurrentHourIndex(hourly.time, current.time);
  const currentInfo = getWeatherInfo(current.weather_code);
  const tomorrowInfo = getWeatherInfo(daily.weather_code[1]);
  const rain = findRainChance(
    hourly.time,
    hourly.precipitation_probability,
    currentIndex
  );
  const uvToday = daily.uv_index_max?.[0];
 
  // 8 giờ TIẾP THEO tính từ giờ hiện tại của địa điểm.
  const hourlyItems: HourlyItem[] = [];
  const lastIndex = Math.min(currentIndex + 8, hourly.time.length);
  for (let i = currentIndex; i < lastIndex; i++) {
    hourlyItems.push({
      time: formatHourLabel(hourly.time[i]),
      temp: formatNumber(hourly.temperature_2m[i], 1),
      condition: getWeatherInfo(hourly.weather_code[i]).icon,
    });
  }
 
  const humidity = current.relative_humidity_2m;
 
  return {
    location: locationName,
    updatedAt: formatUpdatedAt(current.time),
 
    currentTemp: formatNumber(current.temperature_2m, 1),
    condition: currentInfo.label,
    conditionIcon: currentInfo.icon,
 
    highTemp: formatNumber(daily.temperature_2m_max[0], 1),
    lowTemp: formatNumber(daily.temperature_2m_min[0], 1),
 
    humidity:
      typeof humidity === 'number' && Number.isFinite(humidity)
        ? `${Math.round(humidity)}%`
        : null,
 
    rainChanceTime: rain.time,
    rainChanceLabel: rain.label,
 
    windSpeed: formatNumber(current.wind_speed_10m, 1),
    windUnit: 'km/h',
    windLabel: windDescription(current.wind_speed_10m),
 
    uvIndex: formatNumber(uvToday, 2),
    uvLabel: uvDescription(uvToday),
 
    hourly: hourlyItems,
 
    tomorrow: {
      high: formatNumber(daily.temperature_2m_max[1], 1),
      low: formatNumber(daily.temperature_2m_min[1], 1),
      condition: tomorrowInfo.label,
      icon: tomorrowInfo.icon,
    },
  };
}
 