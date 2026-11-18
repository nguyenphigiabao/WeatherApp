import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  WEATHER_GRADIENT,
  WEATHER_GRADIENT_END,
  WEATHER_GRADIENT_START,
} from '../../constants/weather-theme';
import { useLocationSearch } from '../../hooks/use-location-search';
import type { Location } from '../../types/location';
import FavoriteCities from './FavoriteCities';
import LocationRow from './LocationRow';

type Props = {
  favorites: Location[];
  isFavorite: (location: Location) => boolean;
  onToggleFavorite: (location: Location) => void;
  onSelect: (location: Location) => void;
  onClose: () => void;
};

export default function CitySearch({
  favorites,
  isFavorite,
  onToggleFavorite,
  onSelect,
  onClose,
}: Props) {
  const [query, setQuery] = useState('');
  const { results, status, retry } = useLocationSearch(query);

  const trimmed = query.trim();
  const isSearching = trimmed.length >= 2;

  // Nút Back của Android đóng lớp tìm kiếm thay vì thoát app.
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      onClose();
      return true;
    });
    return () => subscription.remove();
  }, [onClose]);

  let body: React.ReactNode;

  if (!isSearching) {
    body = (
      <FavoriteCities
        favorites={favorites}
        onSelect={onSelect}
        onToggleFavorite={onToggleFavorite}
      />
    );
  } else if (status === 'error') {
    body = (
      <View style={styles.messageBox}>
        <Feather name="wifi-off" size={36} color="#FFFFFF" />
        <Text style={styles.messageTitle}>Couldn&apos;t search right now</Text>
        <Text style={styles.messageText}>
          Check your internet connection and try again.
        </Text>
        <TouchableOpacity style={styles.retryButton} onPress={retry}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  } else if (status === 'success' && results.length === 0) {
    body = (
      <View style={styles.messageBox}>
        <Feather name="map-pin" size={36} color="#FFFFFF" />
        <Text style={styles.messageTitle}>No locations found</Text>
        <Text style={styles.messageText}>
          We couldn&apos;t find &quot;{trimmed}&quot;. Try a different spelling or a nearby city.
        </Text>
      </View>
    );
  } else {
    body = (
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.messageText}>Searching…</Text>}
        renderItem={({ item }) => (
          <LocationRow
            location={item}
            isFavourite={isFavorite(item)}
            onPress={() => onSelect(item)}
            onToggleFavourite={() => onToggleFavorite(item)}
          />
        )}
      />
    );
  }

  return (
    <LinearGradient
      colors={WEATHER_GRADIENT}
      start={WEATHER_GRADIENT_START}
      end={WEATHER_GRADIENT_END}
      style={styles.flex}
    >
      <SafeAreaView style={styles.flex}>
        <View style={styles.content}>
          <View style={styles.searchRow}>
            <TouchableOpacity
              onPress={onClose}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              accessibilityLabel="Close search"
            >
              <Feather name="arrow-left" size={24} color="#FFFFFF" />
            </TouchableOpacity>

            <View style={styles.inputWrap}>
              <Feather name="search" size={16} color="rgba(255,255,255,0.75)" />
              <TextInput
                style={styles.input}
                value={query}
                onChangeText={setQuery}
                placeholder="Search city or place"
                placeholderTextColor="rgba(255,255,255,0.55)"
                autoFocus
                autoCorrect={false}
                returnKeyType="search"
                selectionColor="#FFFFFF"
              />
              {status === 'loading' && isSearching ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : null}
              {query.length > 0 ? (
                <TouchableOpacity
                  onPress={() => setQuery('')}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  accessibilityLabel="Clear search"
                  style={styles.clearButton}
                >
                  <Feather name="x-circle" size={18} color="rgba(255,255,255,0.85)" />
                </TouchableOpacity>
              ) : null}
            </View>
          </View>

          <View style={styles.body}>{body}</View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 8,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 14,
    height: 46,
    marginLeft: 14,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    marginLeft: 8,
    paddingVertical: 0,
  },
  clearButton: {
    marginLeft: 8,
  },
  body: {
    flex: 1,
    marginTop: 22,
  },
  list: {
    paddingBottom: 24,
  },
  messageBox: {
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: 12,
  },
  messageTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 14,
    textAlign: 'center',
  },
  messageText: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 18,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    paddingVertical: 10,
    paddingHorizontal: 26,
  },
  retryText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});