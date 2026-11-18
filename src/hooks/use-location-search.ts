import { useCallback, useEffect, useState } from 'react';
import { isAbortError } from '@/services/errors';
import { searchLocations } from '@/services/geocoding';
import type { Location } from '@/types/location';

export type SearchStatus = 'idle' | 'loading' | 'success' | 'error';
const MIN_QUERY_LENGTH = 2;

export function useLocationSearch(query: string, debounceMs = 450) {
    const [response, setResponse] = useState<{ key: string; results: Location[]; status: SearchStatus } | null>(null);
    const [retryKey, setRetryKey] = useState(0);
    const trimmed = query.trim();
    const requestKey = JSON.stringify([trimmed, retryKey]);
    const canSearch = trimmed.length >= MIN_QUERY_LENGTH;
    // Derive pending state from the request identity so old cities never flash for a new query.
    const status: SearchStatus = !canSearch ? 'idle' : response?.key === requestKey ? response.status : 'loading';
    const results = canSearch && response?.key === requestKey ? response.results : [];

    useEffect(() => {
        if (!canSearch) return;
        const controller = new AbortController();
        let cancelled = false;
        const timer = setTimeout(async () => {
            try {
                const found = await searchLocations(trimmed, controller.signal);
                if (!cancelled) setResponse({ key: requestKey, results: found, status: 'success' });
            } catch (error) {
                if (!cancelled && !isAbortError(error)) setResponse({ key: requestKey, results: [], status: 'error' });
            }
        }, debounceMs);
        return () => { cancelled = true; clearTimeout(timer); controller.abort(); };
    }, [trimmed, canSearch, debounceMs, requestKey]);
    const retry = useCallback(() => setRetryKey(key => key + 1), []);
    return { results, status, retry };
}
