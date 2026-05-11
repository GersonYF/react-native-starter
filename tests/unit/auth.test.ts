import { describe, it, expect, beforeEach } from 'vitest';
import { loginSuccess, loginFailure, logout, updateUser } from '@/store/slices/authSlice';
import { createTestStore } from '../__mocks__/setup';
import type { AuthState } from '@/store/slices/authSlice';

describe('Auth Slice', () => {
  let store: ReturnType<typeof createTestStore>;

  beforeEach(() => {
    store = createTestStore();
  });

  it('should start with initial state', () => {
    const state = store.getState().auth;
    expect(state).toEqual({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
  });

  it('should handle login success', () => {
    store.dispatch(
      loginSuccess({ name: 'John Doe', email: 'john@example.com' })
    );

    const state = store.getState().auth;
    expect(state.user).toEqual({
      name: 'John Doe',
      email: 'john@example.com',
    });
    expect(state.isAuthenticated).toBe(true);
    expect(state.isLoading).toBe(false);
  });

  it('should handle login failure', () => {
    // First set loading state
    store.dispatch(loginSuccess({ name: 'Test', email: 'test@test.com' }));
    store.dispatch(logout());
    store.dispatch(loginSuccess({ name: 'Loading', email: 'loading@test.com' }));

    store.dispatch(loginFailure());

    const state = store.getState().auth;
    expect(state.isLoading).toBe(false);
  });

  it('should handle logout', () => {
    store.dispatch(
      loginSuccess({ name: 'John Doe', email: 'john@example.com' })
    );

    store.dispatch(logout());

    const state = store.getState().auth;
    expect(state.user).toBeNull();
    expect(state.isAuthenticated).toBe(false);
    expect(state.isLoading).toBe(false);
  });

  it('should handle update user', () => {
    store.dispatch(
      loginSuccess({ name: 'John Doe', email: 'john@example.com' })
    );

    store.dispatch(updateUser({ name: 'Jane Doe' }));

    const state = store.getState().auth;
    expect(state.user?.name).toBe('Jane Doe');
    expect(state.user?.email).toBe('john@example.com');
  });
});
