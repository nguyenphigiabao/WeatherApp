import * as ExpoLocation from 'expo-location';
import type { Location } from '@/types/location';

export type CurrentLocationErrorKind = 'denied' | 'blocked' | 'unavailable';

export type CurrentLocationError = Error & { kind: CurrentLocationErrorKind };;

function createError(kind: CurrentLocationErrorKind): CurrentLocationError {
    const error = new Error('Current location: ${kind}') as CurrentLocationError;
    error.kind = kind;
    return error;
}

export function getCurrentLocationErrorKind(
    error: unknown
): CurrentLocationErrorKind {
    const kind = (error as { kind?: unknown } | null)?.kind;
    return kind === 'denied' || kind === 'blocked' ? kind : 'unavailable';
}
async function resolvePlaceName(
    latitude: number,
    longitude: number
): Promise<{ name: string, country?: string }> {
    try {
        const [place] = await ExpoLocation.reverseGeocodeAsync({ latitude, longitude });
        const name = place?.city ?? place?.subregion ?? place?. district ?? place?.region;
        if(name) return { name, country: place?.country ?? undefined };
    } catch {

    }
    return { name: 'Current Location' };
}







export async function getCurrentLocation(): Promise<Location> {
    const permission = await ExpoLocation.requestForegroundPermissionsAsync();
  if (permission.status !== 'granted') {
    throw createError(permission.canAskAgain ? 'denied' : 'blocked');
  }
 
  let latitude: number;
  let longitude: number;
  try {
    const position = await ExpoLocation.getCurrentPositionAsync({
      accuracy: ExpoLocation.Accuracy.Balanced,
    });
    latitude = position.coords.latitude;
    longitude = position.coords.longitude;
  } catch {
    throw createError('unavailable');
  }
 
  const place = await resolvePlaceName(latitude, longitude);
  return {
    id: 'current-location',
    name: place.name,
    country: place.country,
    latitude,
    longitude,
    isCurrentLocation: true,
  };
}