import { createSlice } from "@reduxjs/toolkit";
import {
  fetchBookings,
  createBooking,
  updateBookingStatus,
  deleteBooking,
} from "../thunks/bookingsThunks";

const initialState = {
  items: [],
  loading: false,
  error: null,
  currentBooking: null,
};

const bookingsSlice = createSlice({
  name: "bookings",
  initialState,
  reducers: {
    setCurrentBooking: (state, action) => {
      state.currentBooking = action.payload;
    },
    clearCurrentBooking: (state) => {
      state.currentBooking = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBookings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchBookings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(createBooking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
        state.currentBooking = null;
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateBookingStatus.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (booking) => booking.id === action.payload.id
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })

      .addCase(deleteBooking.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (booking) => booking.id !== action.payload
        );
      });
  },
});

export const { setCurrentBooking, clearCurrentBooking, clearError } =
  bookingsSlice.actions;

export default bookingsSlice.reducer;
