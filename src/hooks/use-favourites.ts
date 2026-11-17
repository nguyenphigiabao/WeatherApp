import { useCallback, useEffect, useState } from 'react';

import type { Location } from '../types/location';
import { loadFavorites, saveFavorites } from '../utils/storage';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Location[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Đọc từ AsyncStorage một lần khi mở app.
  useEffect(() => {
    let cancelled = false;
    loadFavorites().then((saved) => {
      if (cancelled) return;
      // Gộp với những thay đổi người dùng có thể đã làm trước khi đọc xong.
      setFavorites((current) => [
        ...saved,
        ...current.filter((c) => !saved.some((s) => s.id === c.id)),
      ]);
      setLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Tự lưu mỗi khi danh sách đổi (chỉ sau khi đã đọc xong để không ghi đè dữ liệu cũ).
  useEffect(() => {
    if (loaded) saveFavorites(favorites);
  }, [favorites, loaded]);

  const isFavorite = useCallback(
    (location: Location) => favorites.some((f) => f.id === location.id),
    [favorites]
  );

  const toggleFavorite = useCallback((location: Location) => {
    setFavorites((current) => {
      if (current.some((f) => f.id === location.id)) {
        return current.filter((f) => f.id !== location.id);
      }
      // Không lưu địa điểm GPS; chỉ giữ các field cần thiết.
      const { id, name, admin1, country, latitude, longitude } = location;
      return [...current, { id, name, admin1, country, latitude, longitude }];
    });
  }, []);

  return { favorites, isFavorite, toggleFavorite };
}