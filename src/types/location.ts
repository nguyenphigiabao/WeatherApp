export type Location = {
  /** Khóa duy nhất. Với kết quả geocoding đây là id của Open-Meteo. */
  id: string;
  name: string;
  /** Tỉnh / bang / khu vực hành chính cấp 1 (nếu có). */
  admin1?: string;
  country?: string;
  latitude: number;
  longitude: number;
  /** true khi vị trí lấy từ GPS (không cho lưu yêu thích). */
  isCurrentLocation?: boolean;
};

// Địa điểm mở app lần đầu. id trùng id geocoding của London để không bị lưu trùng.
export const DEFAULT_LOCATION: Location = {
  id: '2643743',
  name: 'London',
  admin1: 'England',
  country: 'UK',
  latitude: 51.5074,
  longitude: -0.1278,
};