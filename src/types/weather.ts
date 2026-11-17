// Dạng dữ liệu thô Open-Meteo trả về (chỉ các field app đang dùng).
// Mảng có thể chứa null khi thiếu dữ liệu.
export type OpenMeteoResponse = {
  timezone?: string;
  current: {
    time: string; // giờ địa phương của tọa độ, vd "2026-11-08T15:45"
    temperature_2m: number;
    apparent_temperature?: number;
    relative_humidity_2m?: number;
    weather_code: number;
    wind_speed_10m: number;
    is_day?: number;
  };
  hourly: {
    time: string[];
    temperature_2m: (number | null)[];
    weather_code: (number | null)[];
    precipitation_probability?: (number | null)[];
  };
  daily: {
    time?: string[];
    weather_code: (number | null)[];
    temperature_2m_max: (number | null)[];
    temperature_2m_min: (number | null)[];
    uv_index_max?: (number | null)[];
    precipitation_probability_max?: (number | null)[];
  };
};

export type WeatherIconKey = 'sunny' | 'partly-cloudy' | 'cloudy' | 'rain' | 'storm';

export type HourlyItem = {
  time: string;
  temp: string;
  condition: WeatherIconKey;
};

// Cấu trúc mà các component UI đang dùng (giữ nguyên shape cũ, thêm humidity).
export type WeatherData = {
  location: string;
  updatedAt: string;
  currentTemp: string;
  condition: string;
  conditionIcon: WeatherIconKey;
  highTemp: string;
  lowTemp: string;
  humidity: string | null;
  rainChanceTime: string;
  rainChanceLabel: string;
  windSpeed: string;
  windUnit: string;
  windLabel: string;
  uvIndex: string;
  uvLabel: string;
  hourly: HourlyItem[];
  tomorrow: {
    high: string;
    low: string;
    condition: string;
    icon: WeatherIconKey;
  };
};