import {
    useCallback,
    useEffect,
    useState,
} from 'react';
import { isAbortError } from '@/services/errors';
import { searchLocations } from '@/services/geocoding';
import type { Location } from '@/types/location';


export type SearchStatus = 'idle' | 'loading' | 'success' | 'error';


const MIN_QUERY_LENGTH=2;








export function useLocationSearch(query: string, debounceMs = 450) {
    const [results, setResults] = useState<Location[]>([]);
    const [status, setStatus] = useState<SearchStatus>('idle');
    const [retryKey, setRetryKey] = useState(0);

    useEffect(() => {
        const trimmed = query.trim();
        if(trimmed.length < MIN_QUERY_LENGTH) {
            setResults([]);
            setStatus('idle');
            return;
        }
        setStatus('loading');

        const controller = new AbortController();
        let cancelled = false;

        const timer = setTimeout(async () => {
            try {
                const found = await searchLocations(trimmed, controller.signal);
                if(cancelled) return;
                setResults(found);
                setStatus('success');
            } catch(error) {
                if(cancelled || isAbortError(error)) return;
                setResults([]);
                setStatus('error');
            }
        }, debounceMs);
        return () => {
            cancelled = true;
            clearTimeout(timer);
            controller.abort();
        };
    }, [query, debounceMs, retryKey]);
    const retry = useCallback(() => setRetryKey((key) => key + 1 ),[]);
    return { results, status, retry };
}