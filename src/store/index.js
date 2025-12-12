import { configureStore } from "@reduxjs/toolkit";
import trainersReducer from "./slices/trainersSlice";
import authReducer from "./slices/authSlice";
import uiReducer from "./slices/uiSlice";
import bookingsReducer from "./slices/bookingsSlice";

export const store = configureStore({
  reducer: {
    trainers: trainersReducer,
    auth: authReducer,
    ui: uiReducer,
    bookings: bookingsReducer,
  },
  devTools: process.env.NODE_ENV !== "production",
});
