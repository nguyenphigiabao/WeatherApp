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
import CurrentTemperature from '@/components/weather/Currenttemperature';
import Header from '@/components/weather/Header';
import HourlyForecast from '@/components/weather/HourlyPrediction';
import InfoRow from '@/components/weather/Inforow';
import TomorrowCard from '@/components/weather/TomorrowCard';
import WeatherStatus from '@/components/weather/WeatherStatus';
import {
  WEATHER_GRADIENT,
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

  return (
    <View style={styles.flex}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={WEATHER_GRADIENT}
        start={WEATHER_GRADIENT_START}
        end={WEATHER_GRADIENT_END}
        style={styles.flex}
      >
        <SafeAreaView style={styles.flex}>
          <View style={styles.hero}>
            <Header
              location={formatLocationName(location)}
              canFavourite={!location.isCurrentLocation}
              isFavourite={isFavorite(location)}
              locating={locating}
              onToggleFavourite={() => toggleFavorite(location)}
              onLocatePress={handleLocatePress}
              onSearchPress={() => setSearchOpen(true)}
            />

            {weather ? (
              <>
                <CurrentTemperature
                  updatedAt={weather.updatedAt}
                  currentTemp={weather.currentTemp}
                  condition={weather.condition}
                  conditionIcon={weather.conditionIcon}
                  highTemp={weather.highTemp}
                  lowTemp={weather.lowTemp}
                />
                <InfoRow
                  rainChanceTime={weather.rainChanceTime}
                  rainChanceLabel={weather.rainChanceLabel}
                  windSpeed={weather.windSpeed}
                  windUnit={weather.windUnit}
                  windLabel={weather.windLabel}
                  uvIndex={weather.uvIndex}
                  uvLabel={weather.uvLabel}
                />
              </>
            ) : null}
          </View>

          {weather ? (
            <View style={styles.sheet}>
              <ScrollView showsVerticalScrollIndicator={false}>
                <HourlyForecast hourly={weather.hourly} />
                <TomorrowCard tomorrow={weather.tomorrow} />
                <View style={{ height: 40 }} />
              </ScrollView>
            </View>
          ) : state.status === 'error' ? (
            <WeatherStatus status="error" kind={state.kind} onRetry={reload} />
          ) : (
            <WeatherStatus status="loading" />
          )}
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
  hero: {
    paddingHorizontal: 22,
    paddingTop: 8,
  },
  sheet: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: 26,
    paddingHorizontal: 22,
    paddingTop: 22,
  },
});