import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Location } from '@/types/location';

const FAVORITES_KEY = 'weather-app:favorites:v1';

function isLocation(value: unknown): value is Location {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === 'string' &&
    typeof v.name === 'string' &&
    typeof v.latitude === 'number' &&
    typeof v.longitude === 'number'
  );
}

export async function loadFavorites(): Promise<Location[]> {
  try {
    const raw = await AsyncStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    // Lọc dữ liệu hỏng và loại trùng id.
    const seen = new Set<string>();
    return parsed.filter((item): item is Location => {
      if (!isLocation(item) || seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  } catch {
    return [];
  }
}

export async function saveFavorites(favorites: Location[]): Promise<void> {
  try {
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch {
    // Lưu thất bại không làm app crash; lần sau lưu lại sẽ thử lại.
  }
}