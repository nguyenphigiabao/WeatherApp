import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { View } from 'react-native';

// Layered vector artwork stays crisp on every screen without downloading assets.
export default function WeatherIcon({ condition, size = 32, isDay = true }: { condition: string; size?: number; isDay?: boolean }) {
  const clear = condition === 'sunny';
  return (
    <View accessible={false} style={{ width: size, height: size, position: 'relative' }}>
      {(clear || condition === 'partly-cloudy') && (isDay ?
        <LinearGradient colors={['#FFF3AA', '#FFC443', '#F69A2E']} style={{ position: 'absolute', width: size * .65, height: size * .65, borderRadius: size, right: size * .05, top: size * .05 }} /> :
        <Ionicons name="moon" size={size * .72} color="#E4E9FF" style={{ position: 'absolute', right: 0, top: 0 }} />)}
      {!clear && <Ionicons name="cloud" size={size * .9} color={condition === 'storm' ? '#B5C4D4' : '#F4F8FB'} style={{ position: 'absolute', top: size * .05, left: 0, textShadowColor: '#637E9655', textShadowOffset: { width: 0, height: 3 }, textShadowRadius: 5 }} />}
      {(condition === 'rain' || condition === 'snow') && [0, 1, 2].map(i => <Ionicons key={i} name={condition === 'snow' ? 'snow' : 'water'} size={size * .19} color={condition === 'snow' ? '#CBF1FF' : '#51C8FF'} style={{ position: 'absolute', left: size * (.16 + i * .23), top: size * (.69 + (i % 2) * .10) }} />)}
      {condition === 'storm' && <Ionicons name="flash" size={size * .45} color="#FFD35C" style={{ position: 'absolute', left: size * .34, top: size * .53 }} />}
      {condition === 'fog' && <Ionicons name="menu" size={size * .6} color="#BCD8E4" style={{ position: 'absolute', left: size * .16, top: size * .45 }} />}
    </View>
  );
}
