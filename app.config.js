export default {
  name: "React Native Starter",
  slug: "react-native-starter",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "automatic",
  splash: {
    image: "./assets/splash.png",
    resizeMode: "contain",
    backgroundColor: "#ffffff"
  },
  newArchEnabled: true,
  assetBundlePatterns: [
    "**/*"
  ],
  ios: {
    supportsTablet: true,
    bundleIdentifier: "com.rnstarter.app"
  },
  android: {
    adaptiveIcon: {
      foregroundImage: "./assets/adaptive-icon.png",
      backgroundColor: "#ffffff"
    },
    package: "com.rnstarter.app"
  },
  web: {
    favicon: "./assets/favicon.png"
  },
  scheme: "rnstarter",
  plugins: [
    "expo-router",
    "expo-secure-store"
  ]
};
