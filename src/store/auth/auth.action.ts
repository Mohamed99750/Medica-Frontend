import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../utils/axios";
import type { SignupDto, LoginDto } from "../../types/auth.types";

export const signUpAction = createAsyncThunk(
  "auth/signup",
  async (
    { name, email, password, role }: SignupDto,
    { rejectWithValue, fulfillWithValue }
  ) => {
    try {
      const response = await API.post("/auth/signup", {
        name,
        email,
        password,
        role,
      });

      console.log("response.data", response.data);
      return fulfillWithValue({
        user: response.data.user,
        token: response.data.token,
      });
    } catch (error: unknown) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      const message =
        axiosError?.response?.data?.message || "Failed to create account";
      return rejectWithValue({ message });
    }
  }
);

export const loginAction = createAsyncThunk(
  "auth/login",
  async (
    { email, password }: LoginDto,
    { rejectWithValue, fulfillWithValue }
  ) => {
    try {
      const response = await API.post("/auth/login", {
        email,
        password,
      });

      console.log("login response.data", response.data);
      return fulfillWithValue({
        user: response.data.user,
        token: response.data.token,
      });
    } catch (error: unknown) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      const message =
        axiosError?.response?.data?.message || "Failed to sign in";
      return rejectWithValue({ message });
    }
  }
);

export const getMeAction = createAsyncThunk(
  "auth/getMe",
  async (_, { rejectWithValue, fulfillWithValue }) => {
    try {
      const response = await API.get("/auth/me");
      console.log(response);
      if (response.status === 200) {
        return fulfillWithValue(response.data.user);
      }
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);
