import { Feather } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { WeatherData } from '@/types/weather';
import type { WeatherPalette } from '@/constants/weather-theme';
import WeatherIcon from './WeatherIcon';

type Props = { weather: WeatherData; palette: WeatherPalette };
export default function WeatherDashboard({ weather: w, palette: p }: Props) {
  const ink = { color: p.text };
  const muted = { color: p.muted };
  const glass = { backgroundColor: p.card, borderColor: p.border };
  const metrics: { icon: keyof typeof Feather.glyphMap; title: string; value: string; detail: string; color: string }[] = [
    { icon: 'cloud-rain', title: 'PRECIPITATION', value: `${w.precipitation}%`, detail: w.rainChanceLabel === 'No rain expected' ? 'No rain in the next 24h' : `${w.rainChanceLabel} · ${w.rainChanceTime}`, color: p.dark ? '#8DDBFF' : '#237B9C' },
    { icon: 'wind', title: 'WIND', value: `${w.windSpeed} ${w.windUnit}`, detail: w.windLabel, color: p.dark ? '#BCE9DD' : '#38796E' },
    { icon: 'droplet', title: 'HUMIDITY', value: w.humidity ?? '--', detail: 'Current relative humidity', color: p.dark ? '#A8D4FF' : '#3C74AA' },
    { icon: 'sun', title: 'UV INDEX', value: w.uvIndex, detail: w.uvLabel, color: p.dark ? '#FFDA88' : '#996512' },
  ];
  return <>
    <View style={s.hero}>
      <Text style={[s.eyebrow, muted]}>LOCAL WEATHER</Text>
      <WeatherIcon condition={w.conditionIcon} isDay={w.isDay} size={122} />
      <Text style={[s.condition, ink]}>{w.condition}</Text>
      <Text style={[s.temperature, ink]}>{Math.round(Number(w.currentTemp))}°</Text>
      <Text style={[s.feels, muted]}>Feels like {w.feelsLike}° · Celsius</Text>
      <View style={[s.range, glass]}><Text style={[s.rangeText, ink]}>↑ {w.highTemp}°    ↓ {w.lowTemp}°</Text></View>
      <Text style={[s.updated, muted]}>{w.updatedAt} · Local time</Text>
    </View>

    <View style={[s.card, glass]}>
      <View style={[s.sectionHeading, { marginTop: 0, paddingHorizontal: 18 }]}><View style={s.labelRow}><Feather name="clock" size={15} color={p.muted} /><Text style={[s.sectionTitle, ink]}>Hourly forecast</Text></View><Text style={[s.small, muted]}>24h · Your time</Text></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.hours}>
        {w.hourly.map((hour, i) => <View key={`${i}-${hour.time}`} style={[s.hour, i === 0 && { backgroundColor: p.dark ? '#FFFFFF22' : '#FFFFFFB0', borderColor: p.border, borderWidth: 1 }]}>
          <Text style={[s.hourTime, i === 0 ? ink : muted]}>{hour.time}</Text>
          <WeatherIcon condition={hour.condition} isDay={hour.isDay} size={38} />
          <Text style={[s.hourTemp, ink]}>{hour.temp}°</Text>
          <View style={s.rain}><Feather name="droplet" size={10} color={p.accent} /><Text style={[s.small, { color: p.accent }]}>{hour.rainChance ?? '--'}%</Text></View>
        </View>)}
      </ScrollView>
    </View>

    <View style={s.sectionHeading}><Text style={[s.heading, ink]}>Today’s details</Text><Text style={[s.small, muted]}>At a glance</Text></View>
    <View style={s.grid}>{metrics.map(metric => <View key={metric.title} style={[s.metric, glass]}>
      <View style={s.labelRow}><Feather name={metric.icon} size={17} color={metric.color} /><Text style={[s.metricLabel, muted]}>{metric.title}</Text></View>
      <Text style={[s.metricValue, ink]}>{metric.value}</Text>
      <Text style={[s.detail, muted]}>{metric.detail}</Text>
    </View>)}</View>

    <View style={s.sectionHeading}><Text style={[s.heading, ink]}>A look at tomorrow</Text><Feather name="calendar" size={17} color={p.muted} /></View>
    <View style={[s.card, s.tomorrow, glass]}>
      <View style={s.tomorrowTop}>
        <View style={{ flex: 1 }}><Text style={[s.sectionTitle, ink]}>Tomorrow</Text><Text style={[s.tomorrowCondition, muted]}>{w.tomorrow.condition}</Text><Text style={[s.tomorrowTemp, ink]}>{w.tomorrow.high}° <Text style={[s.tomorrowLow, muted]}>/ {w.tomorrow.low}°</Text></Text></View>
        <WeatherIcon condition={w.tomorrow.icon} size={86} />
      </View>
      <View style={[s.tomorrowMetrics, { borderTopColor: p.border }]}>
        {[{ icon: 'cloud-rain' as const, value: `${w.tomorrow.rainChance}%`, label: 'Rain chance' }, { icon: 'wind' as const, value: `${w.tomorrow.windSpeed}`, label: 'Max wind · km/h' }, { icon: 'sun' as const, value: w.tomorrow.uvIndex, label: 'Max UV index' }].map(item => <View key={item.label} style={s.tomorrowMetric}><Feather name={item.icon} size={18} color={p.accent} /><Text style={[s.forecastValue, ink]}>{item.value}</Text><Text style={[s.forecastLabel, muted]}>{item.label}</Text></View>)}
      </View>
    </View>
    <Text style={[s.footer, muted]}>Weather data by Open-Meteo · A little more prepared.</Text>
  </>;
}
const s = StyleSheet.create({
  hero: { alignItems: 'center', paddingTop: 30, paddingBottom: 28 },
  eyebrow: { fontSize: 10, letterSpacing: 3, fontWeight: '600', marginBottom: 16 },
  condition: { fontSize: 19, fontWeight: '500', marginTop: 6 },
  temperature: { fontSize: 100, fontWeight: '200', letterSpacing: -6, lineHeight: 112, paddingLeft: 18 },
  feels: { fontSize: 14 }, range: { paddingHorizontal: 18, paddingVertical: 8, borderRadius: 24, marginTop: 15, borderWidth: 1 },
  rangeText: { fontSize: 13, fontWeight: '600' }, updated: { fontSize: 11, marginTop: 15 },
  card: { borderWidth: 1, borderRadius: 26, paddingTop: 18, overflow: 'hidden' },
  sectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 24, marginBottom: 14, gap: 8 },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  sectionTitle: { fontSize: 15, fontWeight: '600' }, heading: { fontSize: 18, fontWeight: '600' }, small: { fontSize: 11 },
  hours: { padding: 12, paddingTop: 2, gap: 5 },
  hour: { width: 66, paddingVertical: 14, alignItems: 'center', gap: 12, borderRadius: 20 },
  hourTime: { fontSize: 12, fontWeight: '500' }, hourTemp: { fontSize: 20, fontWeight: '600' }, rain: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 }, metric: { width: '47%', flexGrow: 1, borderWidth: 1, borderRadius: 22, padding: 17, minHeight: 140 },
  metricLabel: { fontSize: 9, letterSpacing: 1, fontWeight: '600', flexShrink: 1 }, metricValue: { fontSize: 25, fontWeight: '500', marginTop: 18, marginBottom: 7 }, detail: { fontSize: 12, lineHeight: 18 },
  tomorrow: { padding: 20 }, tomorrowTop: { flexDirection: 'row', alignItems: 'center', gap: 10 }, tomorrowCondition: { fontSize: 14, marginTop: 7 }, tomorrowTemp: { fontSize: 35, fontWeight: '300', marginTop: 12 }, tomorrowLow: { fontSize: 23 },
  tomorrowMetrics: { borderTopWidth: 1, marginTop: 20, paddingTop: 18, flexDirection: 'row' }, tomorrowMetric: { flex: 1, alignItems: 'center', gap: 8 }, forecastValue: { fontSize: 17, fontWeight: '600' }, forecastLabel: { fontSize: 10, textAlign: 'center' }, footer: { textAlign: 'center', fontSize: 10, marginTop: 26, marginBottom: 12 },
});
