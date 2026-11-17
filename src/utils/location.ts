import type { Location } from '@/types/location';

/** "Hanoi, Vietnam" — dùng cho tiêu đề (Header). */
export function formatLocationName(
  location: Pick<Location, 'name' | 'country'>
): string {
  return location.country ? `${location.name}, ${location.country}` : location.name;
}

/** "Hà Nội, Vietnam" — dòng phụ trong danh sách kết quả (vùng + quốc gia). */
export function formatLocationDetail(
  location: Pick<Location, 'admin1' | 'country'>
): string {
  return [location.admin1, location.country].filter(Boolean).join(', ');
}