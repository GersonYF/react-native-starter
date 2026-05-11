import { useAppDispatch } from '@/store/hooks';
import { loginSuccess, logout } from '@/store/slices/authSlice';
import { storage, setItem, getItem, removeItem } from '@/utils/mmkvStorage';

const AUTH_TOKEN_KEY = 'auth_token';
const USER_KEY = 'user_data';

export function useAuth() {
  const dispatch = useAppDispatch();

  const login = async (email: string, password: string) => {
    // Mock login
    const user = { name: 'Test User', email };
    const token = 'mock-jwt-token';

    dispatch(loginSuccess(user));
    setItem(AUTH_TOKEN_KEY, token);
    setItem(USER_KEY, user);
  };

  const logoutUser = () => {
    dispatch(logout());
    removeItem(AUTH_TOKEN_KEY);
    removeItem(USER_KEY);
  };

  const restoreSession = async () => {
    const token = await getItem<string>(AUTH_TOKEN_KEY);
    const user = await getItem<{ name: string; email: string }>(USER_KEY);

    if (token && user) {
      dispatch(loginSuccess(user));
    }
  };

  const isAuthenticated = () => {
    return !!getItem<string>(AUTH_TOKEN_KEY);
  };

  return { login, logout: logoutUser, restoreSession, isAuthenticated };
}
