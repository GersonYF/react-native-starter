import { vi } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../../src/store/slices/authSlice';
import userReducer from '../../src/store/slices/userSlice';

// Mock react-native-mmkv
vi.mock('react-native-mmkv', () => {
  const mockStorage = {
    set: vi.fn(),
    get: vi.fn(),
    delete: vi.fn(),
    clearAll: vi.fn(),
  };
  return { MMKV: vi.fn(() => mockStorage) };
});

// Mock expo-router
vi.mock('expo-router', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    back: vi.fn(),
  }),
  useLocalSearchParams: () => ({}),
  useNavigation: () => ({
    navigate: vi.fn(),
  }),
  Stack: { Screen: ({ children }: { children: React.ReactNode }) => children },
}));

// Mock react-native
vi.mock('react-native', () => {
  const RN = require('react-native');
  return {
    ...RN,
    Platform: {
      OS: 'ios',
      select: vi.fn(),
    },
    Alert: { alert: vi.fn() },
    AppState: {
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      getState: vi.fn(() => 'active'),
    },
    Dimensions: {
      get: vi.fn(() => ({ width: 375, height: 667 })),
    },
    InteractionManager: {
      runAfterInteractions: vi.fn((cb) => cb()),
    },
    Linking: {
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      openURL: vi.fn(),
      canOpenURL: vi.fn(() => Promise.resolve(true)),
      getInitialURL: vi.fn(() => Promise.resolve(null)),
    },
    NativeModules: {
      ...RN.NativeModules,
      StatusBar: { setStyle: vi.fn(), setBackgroundColor: vi.fn() },
    },
    NativeEventEmitter: require('react-native').NativeEventEmitter,
    Pressability: true,
    Animated: {
      ...RN.Animated,
      timing: vi.fn(),
      spring: vi.fn(),
    },
  };
});

// Mock @expo/vector-icons
vi.mock('@expo/vector-icons', () => ({
  Ionicons: 'Ionicons',
}));

import type { AuthState } from '../../src/store/slices/authSlice';
import type { UserState } from '../../src/store/slices/userSlice';

interface RootState {
  auth: AuthState;
  user: UserState;
}

// Setup redux store for tests
export const createTestStore = (initialState?: Partial<RootState>) => {
  return configureStore({
    reducer: {
      auth: authReducer,
      user: userReducer,
    },
    preloadedState: initialState as RootState,
  });
};

export type TestStore = ReturnType<typeof createTestStore>;
