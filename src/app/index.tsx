import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import WeatherScreen from '@/screens/WeatherScreens';
import WeatherIcon from '@/components/weather/WeatherIcon';

export default function App() {
  return (
    <SafeAreaProvider>
      <WeatherScreen />
    </SafeAreaProvider>
  )
}