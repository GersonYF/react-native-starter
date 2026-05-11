export type DetoxConfig = {
  testRunner: string;
  config: string;
  apps: Record<string, {
    type: string;
    binaryPath: string;
    build: string;
  }>;
  devices: Record<string, {
    type: string;
    name: string;
  }>;
  configurations: Record<string, {
    device: string;
    app: string;
  }>;
};

const config: DetoxConfig = {
  testRunner: 'jest',
  config: 'detox/.detoxrc.json',
  apps: {
    'ios.debug': {
      type: 'ios.app',
      binaryPath: 'ios/build/Build/Products/Debug-iphonesimulator/react-native-starter.app',
      build: 'xcodebuild -workspace ios/react-native-starter.xcworkspace -scheme react-native-starter -configuration Debug -sdk iphonesimulator -derivedDataPath ios/build',
    },
    'android.debug': {
      type: 'android.apk',
      binaryPath: 'android/app/build/outputs/apk/debug/app-debug.apk',
      build: 'cd android && ./gradlew assembleDebug assembleAndroidTest -DtestBuildType=debug',
    },
  },
  devices: {
    simulator: {
      type: 'ios.simulator',
      name: 'iPhone 15',
    },
    attached: {
      type: 'device',
      name: 'attached',
    },
  },
  configurations: {
    'ios.sim.debug': {
      device: 'simulator',
      app: 'ios.debug',
    },
    'android.emu.debug': {
      device: 'attached',
      app: 'android.debug',
    },
  },
};

export default config;
