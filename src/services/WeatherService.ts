import type { OpenMeteoResponse } from '@/types/weather';
import { createServiceError } from '@/services/errors';
import { fetchJson } from './http';


const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

function isFiniteNumber(value: unknown): value is number {
    return typeof value === 'number' && Number.isFinite(value);
}



function isValidResponse(data: unknown): data is OpenMeteoResponse {
    if(typeof data !== 'object' || data === null) return false;
    const { current, hourly, daily } = data as Partial<OpenMeteoResponse>;
    if(!current || !hourly || !daily) return false;

    return (
        typeof current.time === 'string' &&
        isFiniteNumber(current.temperature_2m) &&
        isFiniteNumber(current.wind_speed_10m) &&
        isFiniteNumber(current.weather_code) &&
        Array.isArray(hourly.time) &&
        hourly.time.length > 0 &&
        Array.isArray(hourly.temperature_2m) &&
        Array.isArray(hourly.weather_code) &&
        Array.isArray(daily.temperature_2m_max) &&
        daily.temperature_2m_max.length >= 2 &&
        Array.isArray(daily.temperature_2m_min) &&
        daily.temperature_2m_min.length >= 2 &&
        Array.isArray(daily.weather_code) &&
        daily.weather_code.length >= 2
    );
}

export async function getWeather(
    latitude: number,
    longitude: number,
    signal?: AbortSignal
): Promise<OpenMeteoResponse> {
    const url = `${BASE_URL}?latitude=${latitude}&longitude=${longitude}` +
    '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day' +
    '&hourly=temperature_2m,weather_code,precipitation_probability,is_day' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max,precipitation_probability_max,wind_speed_10m_max' +
    '&timezone=auto&forecast_days=7';
    const data = await fetchJson(url, signal);
    
    if(!isValidResponse(data)) {
        throw createServiceError('invalid', 'Unexpected response from weather API');
    }
    return data;
}
