import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import WeatherIcon from './WeatherIcon';

export default function TomorrowCard({ tomorrow }: { tomorrow: any }) {
  return (
    <View>
      <Text style={styles.sectionTitle}>Tomorrow</Text>
      <View style={styles.card}>
        <View style={styles.iconCircle}>
          <WeatherIcon condition={tomorrow.icon} size={20} />
        </View>

        <View style={styles.textColumn}>
          <View style={styles.topRow}>
            <Text style={styles.tomorrowLabel}>Tomorrow</Text>
            <Text style={styles.hiLo}>
              ↑ {tomorrow.high}°  ↓ {tomorrow.low}°
            </Text>
          </View>
          <View style={styles.bottomRow}>
            <Text style={styles.condition}>{tomorrow.condition}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#12131A',
    marginTop: 26,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F8FA',
    borderRadius: 18,
    padding: 14,
    marginTop: 14,
  },
  iconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#EDEFF4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textColumn: {
    flex: 1,
    marginLeft: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tomorrowLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#12131A',
  },
  hiLo: {
    fontSize: 13,
    color: '#4A4D59',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  condition: {
    fontSize: 13,
    color: '#8A8D9A',
  },
});