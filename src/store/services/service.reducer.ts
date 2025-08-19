import { createSlice } from "@reduxjs/toolkit";
import {
  createServiceAction,
  deleteServiceAction,
  getServicesAction,
  updateServiceAction,
} from "./service.action";
import type { Service } from "../../types/service.types";

interface IServiceState {
  services: Service[];
  loading: boolean;
  message: string;
  alertType: string;
}

const initialState: IServiceState = {
  services: [],
  loading: false,
  message: "",
  alertType: "",
};

export const serviceSlice = createSlice({
  name: "service",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getServicesAction.pending, (state) => {
        state.loading = true;
        state.alertType = "getting services";
      })
      .addCase(getServicesAction.fulfilled, (state, action) => {
        state.services = action.payload;
        state.loading = false;
      })
      .addCase(getServicesAction.rejected, (state, action) => {
        state.message =
          (action.payload as { message?: string })?.message ||
          "Something went wrong!";
        state.loading = false;
      })
      .addCase(createServiceAction.pending, (state) => {
        state.loading = true;
        state.alertType = "creating service";
      })
      .addCase(createServiceAction.fulfilled, (state, action) => {
        state.services.push(action.payload);
        state.loading = false;
        state.alertType = "success";
        state.message = "Service created successfully!";
      })
      .addCase(createServiceAction.rejected, (state, action) => {
        state.message =
          (action.payload as { message?: string })?.message ||
          "Something went wrong!";
        state.loading = false;
      })
      .addCase(updateServiceAction.pending, (state) => {
        state.loading = true;
        state.alertType = "updating service";
      })
      .addCase(updateServiceAction.fulfilled, (state, action) => {
        state.services = state.services.map((service) =>
          service.id === action.payload.id ? action.payload : service
        );
        state.loading = false;
        state.alertType = "success";
        state.message = "Service updated successfully!";
      })
      .addCase(updateServiceAction.rejected, (state, action) => {
        state.message =
          (action.payload as { message?: string })?.message ||
          "Something went wrong!";
        state.loading = false;
      })
      .addCase(deleteServiceAction.pending, (state) => {
        state.loading = true;
        state.alertType = "deleting service";
      })
      .addCase(deleteServiceAction.fulfilled, (state, action) => {
        state.services = state.services.filter(
          (service) => service.id !== action.payload.id
        );
        state.loading = false;
        state.alertType = "success";
        state.message = "Service deleted successfully!";
      })
      .addCase(deleteServiceAction.rejected, (state, action) => {
        state.message =
          (action.payload as { message?: string })?.message ||
          "Something went wrong!";
        state.loading = false;
      });
  },
});
