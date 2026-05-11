import { createMMKV, type MMKV } from 'react-native-mmkv';

export const storage: MMKV = createMMKV();

// Helper functions for typed storage
export function setItem(key: string, value: unknown): void {
  storage.set(key, JSON.stringify(value));
}

export function getItem<T>(key: string): T | null {
  const value = storage.getString(key);
  return value ? JSON.parse(value) : null;
}

export function removeItem(key: string): void {
  storage.remove(key);
}

export function clearAll(): void {
  storage.clearAll();
}
