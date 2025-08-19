import { configureStore } from "@reduxjs/toolkit";
import { authSlice } from "./auth/auth.reducer";
import { serviceSlice } from "./services/service.reducer";
import { slotSlice } from "./slots/slot.reducer";
import { bookingSlice } from "./bookings/bookings.reducer";

const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    service: serviceSlice.reducer,
    slot: slotSlice.reducer,
    booking: bookingSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
