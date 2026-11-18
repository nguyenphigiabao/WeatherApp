import { LinearGradient } from 'expo-linear-gradient';
import React, { useCallback, useRef, useState } from 'react';
import {
  Alert,
  Keyboard,
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CitySearch from '@/components/weather/Citysearch';
import Header from '@/components/weather/Header';
import WeatherDashboard from '@/components/weather/WeatherDashboard';
import WeatherBackdrop from '@/components/weather/WeatherBackdrop';
import WeatherStatus from '@/components/weather/WeatherStatus';
import {
  getWeatherPalette,
  WEATHER_GRADIENT_END,
  WEATHER_GRADIENT_START,
} from '../constants/weather-theme';
import { useFavorites } from '@/hooks/use-favourites';
import { useWeather } from '@/hooks/use-weather';
import {
  getCurrentLocation,
  getCurrentLocationErrorKind,
} from '../services/currentLocation';
import { DEFAULT_LOCATION, type Location } from '../types/location';
import { formatLocationName } from '../utils/location';

function showLocationError(error: unknown) {
  const kind = getCurrentLocationErrorKind(error);

  if (kind === 'denied') {
    Alert.alert(
      'Location permission needed',
      'Allow location access to see the weather where you are. You can still search for any city.'
    );
  } else if (kind === 'blocked') {
    Alert.alert(
      'Location access is turned off',
      'Enable location for this app in Settings to see the weather where you are. You can still search for any city.',
      [
        { text: 'Not now', style: 'cancel' },
        { text: 'Open Settings', onPress: () => Linking.openSettings() },
      ]
    );
  } else {
    Alert.alert(
      "Couldn't get your location",
      'Make sure location services are turned on and try again.'
    );
  }
}

export default function WeatherScreen() {
  const [location, setLocation] = useState<Location>(DEFAULT_LOCATION);
  const [searchOpen, setSearchOpen] = useState(false);
  const [locating, setLocating] = useState(false);

  // Đánh số mỗi lần bấm GPS; nếu trong lúc chờ người dùng chọn nơi khác,
  // kết quả GPS cũ bị bỏ qua thay vì ghi đè lựa chọn mới.
  const locateRequestRef = useRef(0);

  const { state, reload } = useWeather(location);
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  const selectLocation = useCallback((next: Location) => {
    locateRequestRef.current += 1;
    setLocating(false);
    setLocation(next);
    setSearchOpen(false);
    Keyboard.dismiss();
  }, []);

  const closeSearch = useCallback(() => {
    setSearchOpen(false);
    Keyboard.dismiss();
  }, []);

  const handleLocatePress = useCallback(async () => {
    if (locating) return;
    const requestId = ++locateRequestRef.current;
    setLocating(true);

    try {
      const current = await getCurrentLocation();
      if (requestId !== locateRequestRef.current) return;
      setLocation(current);
    } catch (error) {
      if (requestId !== locateRequestRef.current) return;
      showLocationError(error);
    } finally {
      if (requestId === locateRequestRef.current) setLocating(false);
    }
  }, [locating]);

  const weather = state.status === 'success' ? state.data : null;
  const palette = getWeatherPalette(weather?.conditionIcon, weather?.isDay);

  return (
    <View style={styles.flex}>
      <StatusBar barStyle={palette.dark || searchOpen ? "light-content" : "dark-content"} />
      <LinearGradient
        colors={palette.colors}
        start={WEATHER_GRADIENT_START}
        end={WEATHER_GRADIENT_END}
        style={styles.flex}
      >
        <WeatherBackdrop condition={weather?.conditionIcon ?? 'cloudy'} isDay={weather?.isDay ?? true} />
        <SafeAreaView style={styles.flex}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
            <Header
              location={formatLocationName(location)}
              color={palette.text}
              canFavourite={!location.isCurrentLocation}
              isFavourite={isFavorite(location)}
              locating={locating}
              onToggleFavourite={() => toggleFavorite(location)}
              onLocatePress={handleLocatePress}
              onSearchPress={() => setSearchOpen(true)}
            />
            {weather ? <WeatherDashboard weather={weather} palette={palette} />
              : state.status === 'error' ? <WeatherStatus status="error" kind={state.kind} onRetry={reload} />
              : <WeatherStatus status="loading" />}
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>

      {searchOpen ? (
        <View style={StyleSheet.absoluteFill}>
          <CitySearch
            favorites={favorites}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
            onSelect={selectLocation}
            onClose={closeSearch}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1, width: '100%', maxWidth: 620, alignSelf: 'center',
    paddingHorizontal: 20, paddingTop: 14, paddingBottom: 28,
  },
});
