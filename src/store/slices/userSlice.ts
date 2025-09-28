import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { UserSliceState } from '../../types/store.types';

const initialUserState: UserSliceState = {
  user: {
    user_id: null,
    role_id: null,
    devotee_id: null,
    branch_id: null,
    name: null,
    email: null,
    phone: null,
    image: null,
  },
  token: {
    accessToken: null,
    refreshToken: null,
  },
  isAuthenticated: false,
  message: '',
  severity: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState: initialUserState,
  reducers: {
    setPartialUserData: (
      state,
      action: PayloadAction<Partial<UserSliceState['user']>>
    ) => {
      state.user = { ...state.user, ...action.payload };
    },
    setIsAuthenticated: (state, action: PayloadAction<boolean>) => {
      state.isAuthenticated = action.payload;
    },
    setUser: (state, action: PayloadAction<UserSliceState['user']>) => {
      state.user = action.payload;
    },
    setToken: (state, action: PayloadAction<UserSliceState['token']>) => {
      state.token = action.payload;
    },
    setMessage: (state, action: PayloadAction<UserSliceState['message']>) => {
      state.message = action.payload;
    },
    setSeverity: (state, action: PayloadAction<UserSliceState['severity']>) => {
      state.severity = action.payload;
    },
    resetMessage: (state) => {
      state.message = '';
    },
    resetSeverity: (state) => {
      state.severity = null;
    },
    resetUser: () => initialUserState,
  },
});

export const {
  setPartialUserData,
  setIsAuthenticated,
  setUser,
  setToken,
  resetUser,
  setMessage,
  setSeverity,
  resetMessage,
  resetSeverity,
} = userSlice.actions;

export default userSlice.reducer;
