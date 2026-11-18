import { useCallback, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { getErrorKind, isAbortError, type ServiceErrorKind } from '@/services/errors';
import { getWeather } from '@/services/WeatherService';
import { mapWeatherData } from '@/services/weatherMapper';
import type { Location } from '@/types/location';
import type { OpenMeteoResponse, WeatherData } from '@/types/weather';
import { formatLocationName } from '@/utils/location';

export type WeatherState =
    | { status: 'loading' }
    | { status: 'success'; data: WeatherData }
    | { status: 'error'; kind: ServiceErrorKind };

type Result = { key: string; raw?: OpenMeteoResponse; error?: ServiceErrorKind };

export function useWeather(location: Location) {
    const [result, setResult] = useState<Result | null>(null);
    const [now, setNow] = useState(() => Date.now());
    const [reloadKey, setReloadKey] = useState(0);
    const { latitude, longitude } = location;
    const displayName = formatLocationName(location);
    const requestKey = JSON.stringify([latitude, longitude, displayName, reloadKey]);

    useEffect(() => {
        const controller = new AbortController();
        let cancelled = false;
        let fetching = false;
        let lastFetch = 0;
        const refresh = async () => {
            if (fetching) return;
            fetching = true;
            lastFetch = Date.now();
            try {
                const raw = await getWeather(latitude, longitude, controller.signal);
                if (!cancelled) {
                    setNow(Date.now());
                    setResult({ key: requestKey, raw });
                }
            } catch (error: unknown) {
                if (!cancelled && !isAbortError(error)) {
                    // Keep usable forecasts during temporary background-refresh failures.
                    setResult(previous => previous?.key === requestKey && previous.raw
                        ? previous : { key: requestKey, error: getErrorKind(error) });
                }
            } finally {
                fetching = false;
            }
        };
        void refresh();
        const timer = setInterval(() => {
            if (AppState.currentState && AppState.currentState !== 'active') return;
            const clock = Date.now();
            setNow(Math.floor(clock / 60_000) * 60_000);
            if (clock - lastFetch >= 5 * 60_000) void refresh();
        }, 1000);
        const subscription = AppState.addEventListener('change', state => {
            if (state === 'active') {
                setNow(Date.now());
                void refresh();
            }
        });
        return () => {
            cancelled = true;
            clearInterval(timer);
            subscription.remove();
            controller.abort();
        };
    }, [latitude, longitude, requestKey]);

    const state: WeatherState = result?.key !== requestKey ? { status: 'loading' }
        : result.raw ? { status: 'success', data: mapWeatherData(result.raw, displayName, new Date(now)) }
        : { status: 'error', kind: result.error ?? 'network' };
    const reload = useCallback(() => setReloadKey(key => key + 1), []);
    return { state, reload };
}
