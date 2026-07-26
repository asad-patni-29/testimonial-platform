import { createAsyncThunk } from "@reduxjs/toolkit";
import testimonialService from "./testimonial-service";
import { successToast } from "@/shared/services/toast-service";
import type {
  CreateTestimonialData,
  GetPublicTestimonialsParams,
  GetTestimonialsParams,
} from "./testimonialTypes";

export const createTestimonialThunk = createAsyncThunk(
  "testimonial/create",
  async (data: CreateTestimonialData, { rejectWithValue }) => {
    try {
      const response = await testimonialService.create(data);
      successToast(
        "Thank you! Your testimonial has been submitted successfully.",
      );
      return response.data.testimonial;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to submit testimonial");
    }
  },
);

export const getPublicTestimonialsThunk = createAsyncThunk(
  "testimonial/getPublic",
  async (params: GetPublicTestimonialsParams = {}, { rejectWithValue }) => {
    try {
      const response = await testimonialService.getPublic(params);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch testimonials");
    }
  },
);

export const getAllTestimonialsThunk = createAsyncThunk(
  "testimonial/getAll",
  async (params: GetTestimonialsParams = {}, { rejectWithValue }) => {
    try {
      const response = await testimonialService.getAll(params);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch testimonials");
    }
  },
);

export const approveTestimonialThunk = createAsyncThunk(
  "testimonial/approve",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await testimonialService.updateStatus(id, "approved");
      successToast("Testimonial approved successfully");
      return response.data.testimonial;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to approve testimonial");
    }
  },
);

export const rejectTestimonialThunk = createAsyncThunk(
  "testimonial/reject",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await testimonialService.updateStatus(id, "rejected");
      successToast("Testimonial rejected");
      return response.data.testimonial;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to reject testimonial");
    }
  },
);

export const deleteTestimonialThunk = createAsyncThunk(
  "testimonial/delete",
  async (id: string, { rejectWithValue }) => {
    try {
      await testimonialService.delete(id);
      successToast("Testimonial deleted successfully");
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to delete testimonial");
    }
  },
);
