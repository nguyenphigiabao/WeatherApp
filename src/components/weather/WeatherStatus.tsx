import { Feather } from '@expo/vector-icons';
import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type { ServiceErrorKind } from '@/services/errors';

type Props =
  | { status: 'loading' }
  | { status: 'error'; kind: ServiceErrorKind; onRetry: () => void };

const ERROR_COPY: Record<ServiceErrorKind, { title: string; message: string }> = {
  network: {
    title: 'Unable to load weather',
    message: 'Check your internet connection and try again.',
  },
  api: {
    title: 'Weather service unavailable',
    message: 'The weather service had a problem. Please try again in a moment.',
  },
  invalid: {
    title: 'Weather data unavailable',
    message: "We couldn't read the weather data for this place. Please try again.",
  },
};

export default function WeatherStatus(props: Props) {
  if (props.status === 'loading') {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="white" />
        <Text style={styles.message}>Loading weather...</Text>
      </View>
    );
  }

  const copy = ERROR_COPY[props.kind];
  return (
    <View style={styles.container}>
      <Feather name="cloud-off" size={40} color="white" />
      <Text style={styles.title}>{copy.title}</Text>
      <Text style={styles.message}>{copy.message}</Text>
      <TouchableOpacity
        style={styles.retryButton}
        onPress={props.onRetry}
        accessibilityRole="button"
        accessibilityLabel="Retry loading weather"
      >
        <Feather name="refresh-cw" size={18} color="white" />
        <Text style={styles.retryText}>Try again</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingBottom: 60,
  },
  title: {
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 18,
    textAlign: 'center',
  },
  message: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 10,
    textAlign: 'center',
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    paddingVertical: 12,
    paddingHorizontal: 28,
  },
  retryText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 8,
  },
});
