import type { Location } from '@/types/location';
import { createServiceError } from '@/services/errors';
import { fetchJson } from '@/services/http';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const MIN_QUERY_LENGTH = 2;
const MAX_RESULTS = 10;

type GeocodingResult = {
    id?: number;
    name?: string;
    latitude?: number;
    longitude?: number;
    country?: string;
    admin1?: string;
};

type GeocodingResponse = {
    results?: GeocodingResult[];
    error?: boolean;
    reason?: string;
};
function isFiniteNumber(value: unknown): value is number {
    return typeof value === 'number' && Number.isFinite(value);
}



export async function searchLocations(
    query: string,
    signal?: AbortSignal
): Promise<Location[]> {
    const name = query.trim();
    if(name.length < MIN_QUERY_LENGTH) return [];

    const url = 
        `${GEOCODING_URL}?name=${encodeURIComponent(name)}` + `&count=${MAX_RESULTS}&language=en&format=json`;
    
    const json = await fetchJson(url, signal);
    if( typeof json !== 'object' || json === null) {
        throw createServiceError('invalid', 'Unexpected geocodding response');
    }
    const results = (json as GeocodingResponse).results ?? [];
    const seen = new Set<string>();
    const locations: Location[] = [];

    for(const r of results) {
        if(!r.name || !isFiniteNumber(r.latitude) || !isFiniteNumber(r.longitude)) {
            continue;
        }
        const id = r.id !== undefined ? String(r.id) : '${r.latitude},${r.longitude}';
        if(seen.has(id)) continue;
        seen.add(id);

        locations.push({
            id,
            name: r.name,
            admin1: r.admin1 || undefined,
            country: r.country || undefined,
            latitude: r.latitude,
            longitude: r.longitude,
        });
    }
    return locations;
}