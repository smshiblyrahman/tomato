import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
}

const loadFromStorage = (): AuthState => {
  try {
    const token = localStorage.getItem('tomato_token');
    const userStr = localStorage.getItem('tomato_user');
    if (token && userStr) {
      const user = JSON.parse(userStr) as AuthUser;
      return { user, token, isAuthenticated: true };
    }
  } catch {
    // ignore
  }
  return { user: null, token: null, isAuthenticated: false };
};

const initialState: AuthState = loadFromStorage();

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: AuthUser; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      localStorage.setItem('tomato_token', action.payload.token);
      localStorage.setItem('tomato_user', JSON.stringify(action.payload.user));
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem('tomato_token');
      localStorage.removeItem('tomato_user');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
