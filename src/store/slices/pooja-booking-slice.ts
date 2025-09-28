import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PoojaBookingState } from '../../types/pooja-booking.types';

const initailPoojaBookingState: PoojaBookingState = {
  pooja_booking_id: 1,
};

const poojaBookingSlice = createSlice({
  name: 'poojaBooking',
  initialState: initailPoojaBookingState,
  reducers: {
    setPoojaBookingId: (state, action: PayloadAction<number>) => {
      state.pooja_booking_id = action.payload;
    },
  },
});

export const { setPoojaBookingId } = poojaBookingSlice.actions;

export default poojaBookingSlice.reducer;
