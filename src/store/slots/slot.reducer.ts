import { createSlice } from "@reduxjs/toolkit";
import type { Slot } from "../../types/slot.types";
import {
  createSlotAction,
  getSlotsForServiceAction,
  updateSlotAction,
  deleteSlotAction,
} from "./slot.action";

interface SlotState {
  slots: Slot[];
  loading: boolean;
  error: string | null;
}

const initialState: SlotState = {
  slots: [],
  loading: false,
  error: null,
};

export const slotSlice = createSlice({
  name: "slots",
  initialState,
  reducers: {
    clearMessage: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getSlotsForServiceAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSlotsForServiceAction.fulfilled, (state, action) => {
        state.slots = action.payload;
        state.loading = false;
      })
      .addCase(getSlotsForServiceAction.rejected, (state, action) => {
        state.error =
          (action.payload as { message: string })?.message ||
          "Failed to fetch slots";
        state.loading = false;
      })
      .addCase(createSlotAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createSlotAction.fulfilled, (state, action) => {
        state.slots.push(action.payload);
        state.loading = false;
      })
      .addCase(createSlotAction.rejected, (state, action) => {
        state.error =
          (action.payload as { message: string })?.message ||
          "Failed to create slot";
        state.loading = false;
      })
      .addCase(updateSlotAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateSlotAction.fulfilled, (state, action) => {
        const index = state.slots.findIndex(
          (slot) => slot.id === action.payload.id
        );
        if (index !== -1) {
          state.slots[index] = action.payload;
        }
        state.loading = false;
      })
      .addCase(updateSlotAction.rejected, (state, action) => {
        state.error =
          (action.payload as { message: string })?.message ||
          "Failed to update slot";
        state.loading = false;
      })
      .addCase(deleteSlotAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteSlotAction.fulfilled, (state, action) => {
        state.slots = state.slots.filter(
          (slot) => slot.id !== action.payload.id
        );
        state.loading = false;
      })
      .addCase(deleteSlotAction.rejected, (state, action) => {
        state.error =
          (action.payload as { message: string })?.message ||
          "Failed to delete slot";
        state.loading = false;
      });
  },
});

export const { clearMessage } = slotSlice.actions;
export default slotSlice.reducer;
