import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../utils/axios";
import type { Slot } from "../../types/slot.types";
import type { CreateSlotDto, UpdateSlotDto } from "../../dtos/slots.dto";

export const getSlotsForServiceAction = createAsyncThunk(
  "slots/getSlotsForService",
  async (serviceId: number, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await API.get(`/slots?serviceId=${serviceId}`);
      return fulfillWithValue(response.data as Slot[]);
    } catch (error: unknown) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      const message =
        axiosError?.response?.data?.message || "Failed to fetch slots";
      return rejectWithValue({ message });
    }
  }
);

export const createSlotAction = createAsyncThunk(
  "slots/createSlot",
  async (slot: CreateSlotDto, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { serviceId, ...rest } = slot;
      const response = await API.post(`/slots/${serviceId}`, rest);
      return fulfillWithValue(response.data as Slot);
    } catch (error: unknown) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      const message =
        axiosError?.response?.data?.message || "Failed to create slot";
      return rejectWithValue({ message });
    }
  }
);

export const updateSlotAction = createAsyncThunk(
  "slots/updateSlot",
  async (slot: UpdateSlotDto, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { id, ...rest } = slot;
      const response = await API.patch(`/slots/${id}`, rest);
      return fulfillWithValue(response.data as Slot);
    } catch (error: unknown) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      const message =
        axiosError?.response?.data?.message || "Failed to update slot";
      return rejectWithValue({ message });
    }
  }
);

export const deleteSlotAction = createAsyncThunk(
  "slots/deleteSlot",
  async (id: number, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await API.delete(`/slots/${id}`);
      return fulfillWithValue(response.data as Slot);
    } catch (error: unknown) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      const message =
        axiosError?.response?.data?.message || "Failed to delete slot";
      return rejectWithValue({ message });
    }
  }
);
