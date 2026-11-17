import {
    useCallback,
    useEffect,
    useState,
} from 'react';

import {
    getErrorKind,
    isAbortError,
    type ServiceErrorKind
} from '@/services/errors';
import { getWeather } from '@/services/WeatherService';
import { mapWeatherData } from '@/services/weatherMapper';
import type { Location } from '@/types/location';
import type { WeatherData } from '@/types/weather';
import { formatLocationName } from '@/utils/location';


export type WeatherState =
    | { status: 'loading' }
    | { status: 'success'; data: WeatherData }
    | { status: 'error'; kind: ServiceErrorKind };



export function useWeather(location: Location) {
    const [state, setState] = useState<WeatherState>({ status: 'loading' });
    const [reloadKey, setReloadKey] = useState(0);

    const { latitude, longitude } = location;
    const displayName = formatLocationName(location);
    useEffect(() => {
        const controller = new AbortController();
        let cancelled = false;
        
        setState({ status: 'loading' });

        getWeather(latitude, longitude, controller.signal)
            .then((raw) => {
                if(cancelled) return;
                setState({ status: 'success', data: mapWeatherData(raw, displayName) });
            })
            .catch((error: unknown) => {
                if(cancelled || isAbortError(error)) return;
                setState({ status: 'error', kind: getErrorKind(error) });
            });
        return () => {
            cancelled = true;
            controller.abort();
        };
    }, [latitude, longitude, displayName, reloadKey]);
    const reload = useCallback(() => setReloadKey((key) => key + 1),[]);

    return { state, reload };
}