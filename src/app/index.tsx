import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import WeatherScreen from '@/screens/WeatherScreens';

export default function App() {
  return (
    <SafeAreaProvider>
      <WeatherScreen />
    </SafeAreaProvider>
  )
}