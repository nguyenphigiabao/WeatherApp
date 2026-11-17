import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import WeatherIcon from './WeatherIcon';

type Props = {
  updatedAt: string;
  currentTemp: string | number;
  condition: string;
  conditionIcon: React.ComponentProps<typeof WeatherIcon>['condition'];
  highTemp: string | number;
  lowTemp: string | number;
};

export default function CurrentTemperature({
  updatedAt,
  currentTemp,
  condition,
  conditionIcon,
  highTemp,
  lowTemp,
}: Props) {
  const { width } = useWindowDimensions();
  const compact = width < 390;

  return (
    <View style={styles.container}>
      <Text style={styles.updatedAt}>{updatedAt}</Text>

      <View style={styles.tempRow}>
        <View style={styles.tempGroup}>
          <Text style={[styles.tempText, compact && styles.compactTempText]}>
            {currentTemp}
          </Text>
          <Text style={[styles.unitText, compact && styles.compactUnitText]}>°C</Text>
        </View>

        <View style={styles.conditionGroup}>
          <WeatherIcon condition={conditionIcon} size={24} />
          <Text style={styles.conditionText} numberOfLines={2}>
            {condition}
          </Text>
        </View>
      </View>

      <View style={styles.hiLoPill}>
        <Text style={styles.hiLoText}>↑ {highTemp}°</Text>
        <Text style={[styles.hiLoText, styles.arrowDown]}>↓ {lowTemp}°</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 18,
  },
  updatedAt: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
  },
  tempRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tempGroup: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flexShrink: 1,
    minWidth: 0,
  },
  tempText: {
    color: '#FFFFFF',
    fontSize: 90,
    fontWeight: '200',
    lineHeight: 110,
    marginLeft: -6,
  },
  compactTempText: {
    fontSize: 66,
    lineHeight: 85,
  },
  unitText: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '300',
    marginTop: 18,
    marginLeft: 4,
  },
  compactUnitText: {
    fontSize: 24,
    marginTop: 13,
  },
  conditionGroup: {
    maxWidth: '35%',
    minWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  conditionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19,
    marginTop: 8,
    textAlign: 'center',
  },
  hiLoPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginTop: 4,
  },
  hiLoText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  arrowDown: {
    marginLeft: 14,
  },
});
