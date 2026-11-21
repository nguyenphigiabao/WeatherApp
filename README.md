# WeatherApp 🌤️

A weather forecast app built with **React Native, TypeScript, and Expo**, featuring a minimal interface, translucent cards, and backgrounds that adapt to the weather. Check conditions at your current location, search for cities, and keep your favorite places close at hand.

[Source code on GitHub](https://github.com/nguyenphigiabao/WeatherApp) · [Screenshots](#screenshots) · [Getting started](#getting-started) · [Project structure](#project-structure)

## Screenshots

Screenshots captured on an iPhone. Weather values reflect the data available at the time of capture.

<table>
  <tr>
    <th>Current weather & hourly forecast</th>
    <th>Nighttime weather in Tokyo</th>
  </tr>
  <tr>
    <td align="center"><img src="https://i.postimg.cc/rpDVmL5R/1795248984868-846140286607117484-1383753122617253414-9b452d7d6a418eaae67649070fc8ba93.jpg" width="280" alt="Cloudy weather at the current location, a temperature of 21 degrees, and an hourly forecast starting with Now" /></td>
    <td align="center"><img src="https://i.postimg.cc/0NzkQq77/1795248984892-846140286607117484-1383753122617253414-2a22cdc8661bba6a52b6c64861288802.jpg" width="280" alt="Tokyo weather with a dark blue background, a moon icon, and a favorite button" /></td>
  </tr>
  <tr>
    <th>Today's details & tomorrow's forecast</th>
    <th>Search & saved locations</th>
  </tr>
  <tr>
    <td align="center"><img src="https://i.postimg.cc/Gp4L21v4/1795248984905-846140286607117484-1383753122617253414-2ae0ef1de1823ca54a18fa65e7b4d0c2.jpg" width="280" alt="Cards showing precipitation probability, wind speed, humidity, UV index, and a detailed forecast for tomorrow" /></td>
    <td align="center"><img src="https://i.postimg.cc/R0WSFzwc/1795248984918-846140286607117484-1383753122617253414-ec5fa59c259ee063f9144e7b39881091.jpg" width="280" alt="Location search screen with saved places including Tokyo, Hanoi, and New York" /></td>
  </tr>
</table>

## Features

- **Current weather:** location, conditions, temperature, feels-like temperature, and daily highs and lows.
- **Hourly forecast:** up to 24 time slots, starting with `Now` and continuing through the following hours, with temperatures, weather icons, and precipitation probabilities.
- **Today's details:** precipitation probability, wind speed, relative humidity, and the day's maximum UV index.
- **Tomorrow's forecast:** conditions, high and low temperatures, maximum precipitation probability, maximum wind speed, and maximum UV index.
- **Location search:** search by city name and choose a location from the results.
- **Current location:** tap the crosshair to check the weather where you are. The app requests location permission when you use this feature.
- **Favorite places:** add or remove cities using the heart icon. Favorites are saved locally with AsyncStorage and available from the search screen.
- **Adaptive appearance:** bright backgrounds for sunny weather, blue-gray tones for clouds and rain, and dark blue tones at night. Colorful icons and subtle rain/snow effects complement the interface. Animations respect the device's reduced-motion setting.

### How the hourly forecast updates

The forecast follows the **device's clock and time zone**, rather than a fixed starting hour:

| Time you open the app | Forecast sequence |
| --- | --- |
| 05:00 | `Now → 6 AM → 7 AM → 8 AM → …` |
| 13:00 | `Now → 2 PM → 3 PM → 4 PM → …` |
| 19:00 | `Now → 8 PM → 9 PM → 10 PM → …` |
| 23:00 | `Now → 12 AM → 1 AM → 2 AM → …` |

When viewing a city in another time zone, **Hourly forecast — Your time** converts the forecast slots to your device's time. The **Local time** line beneath the temperature still shows the observation time in the city's local time zone.

The app updates the time slots while open, refreshes weather data approximately every five minutes while active, and refreshes when returning from the background. If a refresh fails, previously loaded data remains available in the current session.

## Tech stack

The versions below reflect the configuration in [package.json](package.json).

| Component | Technology |
| --- | --- |
| Platform | Expo SDK 58, React Native 0.88.1, React 19.3 |
| Language | TypeScript 6, TSX components |
| Navigation | Expo Router, with routes in `src/app/` |
| Interface | React Native StyleSheet, Expo LinearGradient, Animated |
| Icons | Ionicons and Feather through `@expo/vector-icons` |
| Location | Expo Location |
| Favorite storage | AsyncStorage |
| Code checks | ESLint, TypeScript, and a weather mapper test script |

The project is configured for **iOS, Android, and web**, with a focus on mobile layouts.

## Data sources

The app calls APIs directly from the client. This repository does not include a separate backend.

| Source | Purpose | Implementation |
| --- | --- | --- |
| [Open-Meteo Forecast API](https://open-meteo.com/en/docs) | Current, hourly, and daily weather data | [WeatherService.ts](src/services/WeatherService.ts) |
| [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) | Location search and coordinates | [geocoding.ts](src/services/geocoding.ts) |
| Expo Location | Device coordinates and place names when available | [currentLocation.ts](src/services/currentLocation.ts) |

The current implementation uses Open-Meteo's public endpoints and requires no API key or `.env` file to run. It requests seven days of data; the main interface displays current conditions, 24 hourly slots, and tomorrow's forecast.

API data is validated and transformed in [weatherMapper.ts](src/services/weatherMapper.ts). WMO weather codes are mapped to labels and icons in [weatherCodeMap.tsx](src/services/weatherCodeMap.tsx). An Internet connection is required to search for locations and fetch new forecasts.

## Getting started

Install a Node.js version compatible with Expo SDK 58, npm, and Git. You can use a browser or a device/Expo environment compatible with the project's SDK. See the [Expo SDK 58 documentation](https://docs.expo.dev/versions/v58.0.0/).

```bash
git clone https://github.com/nguyenphigiabao/WeatherApp.git
cd WeatherApp
npm ci
npx expo start
```

Follow the terminal instructions to open the app in a compatible device or Expo environment. Your computer and phone need a network connection that allows access to the development server.

To run the web version:

```bash
npm run web
```

The `npm run android` and `npm run ios` scripts start Expo for the corresponding platform and require a suitable device or emulator/simulator. These commands start the development environment; they do not create release builds.

### Quick guide

1. Tap the **search icon**, enter at least two characters, and select a city from the results.
2. Tap the **crosshair** and grant location permission to see the weather where you are.
3. Tap the **heart** while viewing a city to add or remove it from favorites. Open the search screen to access **Saved locations**.
4. Swipe horizontally through **Hourly forecast** for upcoming hours, then scroll down to **Today's details** and **A look at tomorrow**.

## Project structure

Key directories and files:

```text
WeatherApp/
├── src/
│   ├── app/                         # Expo Router routes and layouts
│   │   ├── _layout.tsx
│   │   └── index.tsx                # Weather screen entry point
│   ├── screens/
│   │   └── WeatherScreens.tsx       # Main screen, search, and location controls
│   ├── components/weather/
│   │   ├── WeatherDashboard.tsx     # Current, hourly, and tomorrow's weather
│   │   ├── WeatherBackdrop.tsx      # Weather backgrounds and effects
│   │   ├── WeatherIcon.tsx          # Layered weather icons
│   │   ├── Header.tsx               # Location, favorites, GPS, and search
│   │   └── Citysearch.tsx           # Search and saved locations
│   ├── hooks/                       # Weather fetching, search, and favorites
│   ├── services/                    # APIs, location, data mapping, and errors
│   ├── constants/weather-theme.ts   # Weather and day/night color palettes
│   ├── types/                       # Weather and location types
│   └── utils/                       # Storage and location formatting
├── assets/                          # App icons and assets
├── docs/screenshots/                # Four screenshots used in this README
├── scripts/test-weather-mapper.cjs   # Weather data and time slot tests
├── app.json                         # Expo configuration
├── eas.json                         # EAS build profiles
└── package.json                     # Dependencies and scripts
```

Main data flow:

```text
Select a city / get the current location
    → useWeather
    → WeatherService (Open-Meteo)
    → weatherMapper + weatherCodeMap
    → WeatherDashboard + WeatherBackdrop
```

## Project checks

```bash
# Lint
npx expo lint

# Check TypeScript types
npx tsc --noEmit

# Test data mapping, device time, midnight rollover, and time zone conversion
node scripts/test-weather-mapper.cjs

# Export the web app to dist/
npx expo export --platform web
```

## Author and license

Project: [nguyenphigiabao/WeatherApp](https://github.com/nguyenphigiabao/WeatherApp).

This repository includes an [MIT license](LICENSE). The license file currently retains Expo's copyright notice from the starter project. Weather and location data are provided by Open-Meteo and are subject to the provider's separate data/API terms.
