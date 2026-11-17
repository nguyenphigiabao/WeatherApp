import React from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';

import type { Location } from '../../types/location';
import LocationRow from './LocationRow';

type Props = {
  favorites: Location[];
  onSelect: (location: Location) => void;
  onToggleFavorite: (location: Location) => void;
};

export default function FavoriteCities({
  favorites,
  onSelect,
  onToggleFavorite,
}: Props) {
  return (
    <FlatList
      data={favorites}
      keyExtractor={(item) => item.id}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.list}
      ListHeaderComponent={<Text style={styles.title}>Saved locations</Text>}
      ListEmptyComponent={
        <Text style={styles.emptyText}>
          No saved locations yet. Search for a place and tap the heart to save it.
        </Text>
      }
      renderItem={({ item }) => (
        <LocationRow
          location={item}
          isFavourite
          onPress={() => onSelect(item)}
          onToggleFavourite={() => onToggleFavorite(item)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingTop: 8,
    paddingBottom: 24,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
  },
  emptyText: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 14,
    lineHeight: 20,
  },
});