/// <reference types="detox" />
import { describe, it, beforeEach } from 'vitest';
import detox, { device, element, by, expect as detoxExpect } from 'detox';

describe('Detox E2E First Test', () => {
  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should have a welcome message', async () => {
    await detoxExpect(element(by.id('welcome-text'))).toBeVisible();
  });

  it('should navigate to login screen', async () => {
    await detoxExpect(element(by.type('TextInput'))).toBeVisible();
  });
});
