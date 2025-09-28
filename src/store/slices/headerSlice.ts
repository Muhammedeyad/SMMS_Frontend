import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { HeaderProps } from '../../types/layout.types';

const initialHeaderState: HeaderProps = {
  icon: null,
  title: '',
  description: '',
  additionalContent: null,
};

const headerSlice = createSlice({
  name: 'header',
  initialState: initialHeaderState,
  reducers: {
    setHeader: (state, action: PayloadAction<HeaderProps>) => {
      Object.assign(state, action.payload);
    },
    resetHeader: () => initialHeaderState,
  },
});

export const { setHeader, resetHeader } = headerSlice.actions;

export default headerSlice.reducer;
