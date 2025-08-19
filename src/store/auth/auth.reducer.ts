import { createSlice } from "@reduxjs/toolkit";
import { getMeAction, signUpAction, loginAction } from "./auth.action";
import type { User } from "../../types/auth.types";
import Cookies from "js-cookie";

interface IAuthState {
  loading: string;
  message: string;
  alertType: string;
  apiName: string;
  user: User | null;
}

const initialState: IAuthState = {
  loading: "",
  message: "",
  alertType: "",
  apiName: "",
  user: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearMessage: (state) => {
      state.alertType = "";
      state.apiName = "";
      state.message = "";
    },
    signOut: (state) => {
      state.user = null;
      state.loading = "";
      state.message = "";
      state.alertType = "";
      state.apiName = "";
      Cookies.remove("token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signUpAction.pending, (state) => {
        state.loading = "signup";
        state.apiName = "signup";
      })
      .addCase(signUpAction.fulfilled, (state, action) => {
        console.log("action.payload", action.payload);
        state.loading = "";
        state.message = "You have signed up successfully!";
        state.alertType = "success";
        state.user = action.payload?.user;
        Cookies.set("token", action.payload?.token);
      })
      .addCase(signUpAction.rejected, (state, action) => {
        state.loading = "";
        state.alertType = "error";
        state.message =
          (action.payload as { message?: string })?.message ||
          "Something went wrong!";
      })
      .addCase(loginAction.pending, (state) => {
        state.loading = "login";
        state.apiName = "login";
      })
      .addCase(loginAction.fulfilled, (state, action) => {
        state.loading = "";
        state.message = "Welcome back!";
        state.alertType = "success";
        state.user = action.payload?.user;
        if (action.payload?.token) {
          Cookies.set("token", action.payload.token, {
            expires: 7,
            secure: false,
            sameSite: "lax",
          });
        }
      })
      .addCase(loginAction.rejected, (state, action) => {
        state.loading = "";
        state.alertType = "error";
        state.message =
          (action.payload as { message?: string })?.message ||
          "Invalid credentials!";
      })
      .addCase(getMeAction.pending, (state) => {
        state.loading = "getMe";
        state.apiName = "getMe";
      })
      .addCase(getMeAction.fulfilled, (state, action) => {
        console.log("action.payload", action.payload);
        state.loading = "";
        state.user = action.payload;
      })
      .addCase(getMeAction.rejected, (state) => {
        state.loading = "";
        state.alertType = "error";
        state.message = "Something went wrong!";
      });
  },
});

export const { clearMessage, signOut } = authSlice.actions;
