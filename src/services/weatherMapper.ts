import type { HourlyItem, OpenMeteoResponse, WeatherData } from '@/types/weather';
import { getWeatherInfo } from '@/services/weatherCodeMap';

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
  return `${pad(t.hour)}:00`;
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
  if (!probabilities?.slice(fromIndex, fromIndex + 24).some(p => typeof p === 'number' && Number.isFinite(p))) {
    return { time: 'Next 24h', label: 'Rain forecast unavailable' };
  }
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
  locationName: string,
  now: Date = new Date()
): WeatherData {
  const { current, hourly, daily } = data;

  // API timestamps are city-local wall times; compare instants using its UTC offset.
  const offset = (data.utc_offset_seconds ?? 0) * 1000;
  const cityNow = new Date(now.getTime() + offset).toISOString().slice(0, 16);
  const currentIndex = findCurrentHourIndex(hourly.time, cityNow);
  const currentIsThisHour = current.time.slice(0, 13) === cityNow.slice(0, 13);
  const deviceHourLabel = (iso: string) => {
    const date = new Date(Date.parse(iso + 'Z') - offset);
    const hour = date.getHours();
    const minute = date.getMinutes();
    return `${hour % 12 || 12}${minute ? ':' + pad(minute) : ''} ${hour >= 12 ? 'PM' : 'AM'}`;
  };
  const currentInfo = getWeatherInfo(current.weather_code);
  const tomorrowInfo = getWeatherInfo(daily.weather_code[1]);
  const rain = findRainChance(
    hourly.time,
    hourly.precipitation_probability,
    currentIndex
  );
  const uvToday = daily.uv_index_max?.[0];

  // Use the device clock even when the API's current observation is delayed.
  const hourlyItems: HourlyItem[] = [];
  const lastIndex = Math.min(currentIndex + 24, hourly.time.length);
  for (let i = currentIndex; i < lastIndex; i++) {
    if (i === currentIndex && (hourly.time[i] > cityNow || Date.parse(hourly.time[i] + 'Z') + 3600000 <= now.getTime() + offset)) continue;
    hourlyItems.push({
      time: i === currentIndex ? 'Now' : deviceHourLabel(hourly.time[i]),
      temp: formatNumber(i === currentIndex && currentIsThisHour ? current.temperature_2m : hourly.temperature_2m[i], 0),
      condition: i === currentIndex && currentIsThisHour ? currentInfo.icon : getWeatherInfo(hourly.weather_code[i]).icon,
      rainChance: formatNumber(hourly.precipitation_probability?.[i], 0),
      isDay: (i === currentIndex && currentIsThisHour ? current.is_day : hourly.is_day?.[i]) !== 0,
    });
  }

  const humidity = current.relative_humidity_2m;

  return {
    location: locationName,
    isDay: current.is_day !== 0,
    feelsLike: formatNumber(current.apparent_temperature, 0),
    precipitation: formatNumber(hourly.precipitation_probability?.[currentIndex], 0),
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
      rainChance: formatNumber(daily.precipitation_probability_max?.[1], 0),
      windSpeed: formatNumber(daily.wind_speed_10m_max?.[1], 1),
      uvIndex: formatNumber(daily.uv_index_max?.[1], 1),
    },
  };
}
