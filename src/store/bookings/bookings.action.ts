import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../utils/axios";
import type { CreateBookingDto } from "../../dtos/booking.dto";
import type { Booking } from "../../types/booking.types";

const createBookingAction = createAsyncThunk(
  "bookings/createBooking",
  async (booking: CreateBookingDto, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await API.post("/bookings", booking);
      return fulfillWithValue(response.data as Booking);
    } catch (error) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      const message =
        axiosError?.response?.data?.message || "Failed to create booking";
      return rejectWithValue({ message });
    }
  }
);

const getBookingsAction = createAsyncThunk(
  "bookings/getBookings",
  async (_, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await API.get("/bookings");
      return fulfillWithValue(response.data as Booking[]);
    } catch (error) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      const message =
        axiosError?.response?.data?.message || "Failed to get bookings";
      return rejectWithValue({ message });
    }
  }
);

const cancelBookingAction = createAsyncThunk(
  "bookings/cancelBooking",
  async (id: number, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await API.patch(`/bookings/${id}/cancel`);
      return fulfillWithValue(response.data.message);
    } catch (error) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      const message =
        axiosError?.response?.data?.message || "Failed to cancel booking";
      return rejectWithValue({ message });
    }
  }
);
export { createBookingAction, getBookingsAction, cancelBookingAction };
