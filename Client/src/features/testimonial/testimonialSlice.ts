import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { SliceNames } from "@/constants/redux-constant";
import {
  createTestimonialThunk,
  getPublicTestimonialsThunk,
  getAllTestimonialsThunk,
  approveTestimonialThunk,
  rejectTestimonialThunk,
  deleteTestimonialThunk,
} from "./testimonial-async-thunk";
import type { TestimonialState } from "./testimonialTypes";

const initialState: TestimonialState = {
  publicTestimonials: [],
  publicPagination: null,
  testimonials: [],
  pagination: null,
  loading: false,
  submitting: false,
  error: null,
  lastSubmitted: null,
};

const testimonialSlice = createSlice({
  name: SliceNames.TESTIMONIAL,
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearLastSubmitted: (state) => {
      state.lastSubmitted = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createTestimonialThunk.pending, (state) => {
        state.submitting = true;
        state.error = null;
      })
      .addCase(createTestimonialThunk.fulfilled, (state, action) => {
        state.submitting = false;
        state.lastSubmitted = action.payload;
        state.error = null;
      })
      .addCase(createTestimonialThunk.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload as string;
      });

    builder
      .addCase(getPublicTestimonialsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPublicTestimonialsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.publicTestimonials = action.payload.testimonials;
        state.publicPagination = action.payload.pagination;
        state.error = null;
      })
      .addCase(getPublicTestimonialsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    builder
      .addCase(getAllTestimonialsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllTestimonialsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.testimonials = action.payload.testimonials;
        state.pagination = action.payload.pagination;
        state.error = null;
      })
      .addCase(getAllTestimonialsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    builder
      .addCase(approveTestimonialThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(approveTestimonialThunk.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.testimonials.findIndex(
          (t) => t._id === action.payload._id,
        );
        if (index !== -1) {
          state.testimonials[index] = action.payload;
        }
        state.error = null;
      })
      .addCase(approveTestimonialThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    builder
      .addCase(rejectTestimonialThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(rejectTestimonialThunk.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.testimonials.findIndex(
          (t) => t._id === action.payload._id,
        );
        if (index !== -1) {
          state.testimonials[index] = action.payload;
        }
        state.error = null;
      })
      .addCase(rejectTestimonialThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    builder
      .addCase(deleteTestimonialThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTestimonialThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.testimonials = state.testimonials.filter(
          (t) => t._id !== action.payload,
        );
        state.error = null;
      })
      .addCase(deleteTestimonialThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, clearLastSubmitted, setLoading } =
  testimonialSlice.actions;

export default testimonialSlice.reducer;
