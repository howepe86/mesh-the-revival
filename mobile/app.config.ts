import type { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'Mesh',
  slug: 'mesh',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'light',
  scheme: 'mesh',
  extra: {
    webUrl: process.env.EXPO_PUBLIC_WEB_URL ?? '',
  },
  ios: {
    supportsTablet: false,
    bundleIdentifier: 'com.mesh.app',
    infoPlist: {
      NSAppTransportSecurity: {
        NSAllowsLocalNetworking: true,
      },
    },
  },
  android: {
    package: 'com.mesh.app',
    usesCleartextTraffic: true,
    adaptiveIcon: {
      backgroundColor: '#E6F4FE',
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },
  web: {
    favicon: './assets/favicon.png',
  },
};

export default config;
