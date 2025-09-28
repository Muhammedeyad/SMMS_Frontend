import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { MenuSliceState } from '../../types/store.types';

const initialMenuState: MenuSliceState = {
  activeMenu: '',
  menuData: [],
};

const menuSlice = createSlice({
  name: 'menu',
  initialState: initialMenuState,
  reducers: {
    setActiveMenu: (state, action: PayloadAction<string>) => {
      state.activeMenu = action.payload;
    },
    setMenuData: (state, action: PayloadAction<MenuSliceState['menuData']>) => {
      state.menuData = action.payload;
    },
    resetMenu: () => initialMenuState,
  },
});

export const { setActiveMenu, setMenuData, resetMenu } = menuSlice.actions;

export default menuSlice.reducer;
