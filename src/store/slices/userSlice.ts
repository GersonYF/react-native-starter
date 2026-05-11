import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UserProfile {
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  createdAt?: string;
}

export interface UserState {
  profile: UserProfile | null;
  preferences: {
    theme: 'light' | 'dark' | 'system';
    notifications: boolean;
    language: string;
  };
}

const initialState: UserState = {
  profile: null,
  preferences: {
    theme: 'system',
    notifications: true,
    language: 'en',
  },
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<UserProfile>) => {
      state.profile = action.payload;
    },
    updateProfile: (state, action: PayloadAction<Partial<UserProfile>>) => {
      if (state.profile) {
        state.profile = { ...state.profile, ...action.payload };
      }
    },
    setPreferences: (state, action: PayloadAction<Partial<UserState['preferences']>>) => {
      state.preferences = { ...state.preferences, ...action.payload };
    },
    resetUser: (state) => {
      state.profile = null;
      state.preferences = {
        theme: 'system',
        notifications: true,
        language: 'en',
      };
    },
  },
});

export const { setProfile, updateProfile, setPreferences, resetUser } = userSlice.actions;
export default userSlice.reducer;
