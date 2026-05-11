# React Native Starter 🚀

A production-ready React Native mobile application built with Expo SDK 51+.

## 📋 Features

- **React Native + Expo SDK 51+** — Cross-platform mobile development
- **Redux Toolkit + RTK Query** — State management with async data fetching
- **React Navigation v6** — Stack + Bottom Tab navigation
- **MMKV Storage** — Fast, secure local storage (no AsyncStorage)
- **React Hook Form + Zod** — Type-safe form validation
- **TypeScript Strict Mode** — Full type safety
- **Vitest + React Testing Library** — Unit testing
- **Detox** — End-to-end testing
- **GitHub Actions CI** — Automated linting, type-checking, testing, and building
- **ESLint + Prettier + Husky** — Code quality enforcement

## 📁 Project Structure

```
app/
  _layout.tsx          # Root layout with Redux Provider
  (tabs)/              # Tab navigation group
    _layout.tsx        # Tab navigator configuration
    index.tsx          # Home screen
    account.tsx        # Account/Profile screen
  auth/                # Authentication group
    _layout.tsx        # Stack navigator for auth screens
    login.tsx          # Login screen
    register.tsx       # Register screen
src/
  store/               # Redux store configuration
    index.ts           # Store setup
    slices/            # Redux slices
      authSlice.ts     # Authentication state
      userSlice.ts     # User profile state
    hooks.ts           # Typed Redux hooks
  services/            # API services
    api.ts             # RTK Query API endpoints
  hooks/               # Custom hooks
    useAuth.ts         # Authentication hook
  utils/               # Utilities
    validation.ts      # Zod validation schemas
    mmkvStorage.ts     # MMKV storage helpers
tests/
  __mocks__/           # Test mocks
  unit/                # Unit tests
  e2e/                 # E2E tests
.github/
  workflows/
    ci.yml             # GitHub Actions CI pipeline
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Xcode (for iOS development)
- Android Studio (for Android development)
- Expo CLI: `npm i -g expo-cli`

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd react-native-starter

# Install dependencies
npm install

# Start the development server
npm start
```

## 📱 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo development server |
| `npm run android` | Run on Android device/emulator |
| `npm run ios` | Run on iOS simulator |
| `npm run web` | Run on web browser |
| `npm run test` | Run Vitest unit tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:e2e` | Run Detox E2E tests |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint with auto-fix |
| `npm run format` | Format code with Prettier |
| `npm run type-check` | Run TypeScript type checking |

## 🧪 Testing

### Unit Tests

```bash
npm run test
```

### E2E Tests

```bash
# Build the app first
npm run test:e2e:build

# Run Detox tests
npm run test:e2e
```

### Test Coverage

```bash
npm run test -- --coverage
```

## 🏗️ Building for Production

### iOS

```bash
eas build --platform ios --profile production
```

### Android

```bash
eas build --platform android --profile production
```

### Web

```bash
npx expo export --platform web
```

## 📦 Deployment

This project uses [EAS Build](https://expo.dev/eas) for cloud builds and deployment.

1. Install EAS CLI: `npm i -g eas-cli`
2. Login to Expo: `eas login`
3. Configure: `eas build:configure`
4. Build: `eas build --platform ios` (or `android`)

## 🔧 Configuration

- `app.config.js` — Expo configuration
- `tsconfig.json` — TypeScript configuration
- `metro.config.js` — Metro bundler configuration
- `vitest.config.ts` — Vitest testing configuration
- `.eslintrc.js` — ESLint configuration
- `.prettierrc.js` — Prettier configuration

## 📝 License

MIT
