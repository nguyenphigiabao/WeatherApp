import React, { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, AppState, Easing, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { WeatherIconKey } from '@/types/weather';

export default function WeatherBackdrop({ condition, isDay }: { condition: WeatherIconKey; isDay: boolean }) {
  const [phase] = useState(() => new Animated.Value(0));
  const [reduceMotion, setReduceMotion] = useState(true);
  const [active, setActive] = useState(AppState.currentState === 'active');
  const wet = condition === 'rain' || condition === 'storm' || condition === 'snow';
  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then(value => { if (mounted) setReduceMotion(value); });
    const motion = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    const state = AppState.addEventListener('change', value => setActive(value === 'active'));
    return () => { mounted = false; motion.remove(); state.remove(); };
  }, []);
  useEffect(() => {
    if (reduceMotion || !active || !wet) return;
    const loop = Animated.loop(Animated.timing(phase, { toValue: 1, duration: condition === 'snow' ? 6500 : 2600, easing: Easing.linear, useNativeDriver: true, isInteraction: false }));
    loop.start();
    return () => { loop.stop(); phase.setValue(0); };
  }, [phase, reduceMotion, active, wet, condition]);
  return <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]}>
    {(condition === 'sunny' || condition === 'partly-cloudy') && <View style={{ position: 'absolute', top: 85, right: '-10%', width: 320, height: 320, borderRadius: 200, backgroundColor: isDay ? '#FFCA5325' : '#D7E5FF0D', borderWidth: 35, borderColor: isDay ? '#FFEFAB35' : '#D7E5FF08' }} />}
    {condition !== 'sunny' && [0, 1, 2].map(i => <Ionicons key={i} name="cloud" size={260 + i * 75} color={isDay ? '#D8E5ED' : '#9DAEC5'} style={{ position: 'absolute', top: 80 + i * 110, left: i % 2 ? '-20%' : '45%', opacity: .08 }} />)}
    {wet && <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ translateY: phase.interpolate({ inputRange: [0, 1], outputRange: [-160, 0] }) }] }]}>
      {Array.from({ length: 28 }, (_, i) => <View key={i} style={{ position: 'absolute', left: `${(i * 37) % 100}%`, top: 30 + (i * 71) % 650, width: condition === 'snow' ? 5 : 1.5, height: condition === 'snow' ? 5 : 20, borderRadius: 5, backgroundColor: '#E0F4FF', opacity: .18, transform: [{ rotate: '18deg' }] }} />)}
    </Animated.View>}
    {(condition === 'rain' || condition === 'storm' || condition === 'fog') && [0, 1, 2].map(i => <View key={`wind-${i}`} style={{ position: 'absolute', top: 270 + i * 32, right: i * 30, width: 100 + i * 24, height: 28, borderTopWidth: 1, borderColor: '#D8ECF521', borderRadius: 60 }} />)}
  </View>;
}
