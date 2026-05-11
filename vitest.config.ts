export default {
  test: {
    globals: true,
    environment: 'jsdom',
    setupFilesAfterEnv: ['<rootDir>/tests/__mocks__/setup.ts'],
    alias: {
      '@': '<rootDir>/src',
    },
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      reportsDirectory: './coverage',
    },
  },
};
