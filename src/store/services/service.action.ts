import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../utils/axios";
import type { Service } from "../../types/service.types";
import type {
  CreateServiceDto,
  UpdateServiceDto,
} from "../../dtos/service.dto";

export const getServicesAction = createAsyncThunk(
  "services/getServices",
  async (_, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await API.get("/services");
      return fulfillWithValue(response.data as Service[]);
    } catch (error: unknown) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      const message =
        axiosError?.response?.data?.message || "Failed to fetch services";
      return rejectWithValue({ message });
    }
  }
);
export const createServiceAction = createAsyncThunk(
  "services/createService",
  async (
    service: CreateServiceDto | FormData,
    { rejectWithValue, fulfillWithValue }
  ) => {
    try {
      const response = await API.post("/services", service, {
        headers: {
          "Content-Type":
            service instanceof FormData
              ? "multipart/form-data"
              : "application/json",
        },
      });
      return fulfillWithValue(response.data as Service);
    } catch (error: unknown) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      const message =
        axiosError?.response?.data?.message || "Failed to create service";
      return rejectWithValue({ message });
    }
  }
);

export const updateServiceAction = createAsyncThunk(
  "services/updateService",
  async (
    service: UpdateServiceDto | { id: number; data: FormData },
    { rejectWithValue, fulfillWithValue }
  ) => {
    try {
      let response;
      if ("id" in service && "data" in service) {
        // Handle FormData for image upload
        response = await API.patch(`/services/${service.id}`, service.data, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
      } else {
        // Handle regular JSON update
        const { id, ...rest } = service as UpdateServiceDto;
        response = await API.patch(`/services/${id}`, rest);
      }
      return fulfillWithValue(response.data as Service);
    } catch (error: unknown) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      const message =
        axiosError?.response?.data?.message || "Failed to update service";
      return rejectWithValue({ message });
    }
  }
);

export const deleteServiceAction = createAsyncThunk(
  "services/deleteService",
  async (id: number, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await API.delete(`/services/${id}`);
      return fulfillWithValue(response.data as Service);
    } catch (error: unknown) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      const message =
        axiosError?.response?.data?.message || "Failed to delete service";
      return rejectWithValue({ message });
    }
  }
);
