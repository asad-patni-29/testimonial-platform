import { successToast } from "@/shared/services/toast-service";
import { createAsyncThunk } from "@reduxjs/toolkit";
import authService from "./auth-service";
import type { LoginCredentials } from "./authTypes";

/**
 * Login async thunk
 */
export const loginThunk = createAsyncThunk(
  "auth/login",
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const response = await authService.signIn(credentials);
      successToast("Login successful!");
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || "Login failed");
    }
  },
);

/**
 * Logout async thunk
 */
export const logoutThunk = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await authService.logout();
      successToast("Logged out successfully");
      return;
    } catch (error: any) {
      // Even if API call fails, we should logout locally
      return rejectWithValue(error.message || "Logout failed");
    }
  },
);
