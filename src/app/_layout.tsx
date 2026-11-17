import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';
import { Slot } from 'expo-router'; // 👈 Thêm Slot từ expo-router

import { AnimatedSplashOverlay } from '@/components/animated-icon';
// ❌ Xóa import AppTabs

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      {/* Thay <AppTabs /> bằng <Slot /> để hiển thị trực tiếp màn hình WeatherScreen */}
      <Slot />
    </ThemeProvider>
  );
}