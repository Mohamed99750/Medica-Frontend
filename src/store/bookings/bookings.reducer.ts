import { createSlice } from "@reduxjs/toolkit";
import type { Booking } from "../../types/booking.types";
import {
  cancelBookingAction,
  createBookingAction,
  getBookingsAction,
} from "./bookings.action";

interface IBookingState {
  bookings: Booking[];
  loading: boolean;
  message: string;
  alertType: string;
}

const initialState: IBookingState = {
  bookings: [],
  loading: false,
  message: "",
  alertType: "",
};

export const bookingSlice = createSlice({
  name: "bookings",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createBookingAction.pending, (state) => {
        state.loading = true;
        state.alertType = "creating booking";
      })
      .addCase(createBookingAction.fulfilled, (state) => {
        state.loading = false;
        state.alertType = "success";
      })
      .addCase(createBookingAction.rejected, (state, action) => {
        state.loading = false;
        state.message =
          (action.payload as { message?: string })?.message ||
          "Something went wrong!";
        state.alertType = "error";
      })
      .addCase(getBookingsAction.pending, (state) => {
        state.loading = true;
        state.alertType = "getting bookings";
      })
      .addCase(getBookingsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings = action.payload;
      })
      .addCase(getBookingsAction.rejected, (state, action) => {
        state.loading = false;
        state.message =
          (action.payload as { message?: string })?.message ||
          "Something went wrong!";
        state.alertType = "error";
      })
      .addCase(cancelBookingAction.pending, (state) => {
        state.loading = true;
        state.alertType = "cancelling booking";
      })
      .addCase(cancelBookingAction.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(cancelBookingAction.rejected, (state, action) => {
        state.loading = false;
        state.message =
          (action.payload as { message?: string })?.message ||
          "Something went wrong!";
        state.alertType = "error";
      });
  },
});
