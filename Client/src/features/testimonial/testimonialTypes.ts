export const TestimonialStatus = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
} as const;

export type TestimonialStatus =
  (typeof TestimonialStatus)[keyof typeof TestimonialStatus];

export interface Testimonial {
  _id: string;
  name: string;
  email: string;
  company?: string;
  text: string;
  rating: number;
  photoUrl?: string;
  status: TestimonialStatus;
  createdAt: string;
  updatedAt: string;
}

export interface PublicTestimonial {
  id: string;
  name: string;
  company: string | null;
  text: string;
  rating: number;
  photoUrl: string | null;
  createdAt: string;
}

export interface CreateTestimonialData {
  name: string;
  email: string;
  company?: string;
  text: string;
  rating: number;
  photoUrl?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface TestimonialState {
  publicTestimonials: PublicTestimonial[];
  publicPagination: PaginationMeta | null;

  testimonials: Testimonial[];
  pagination: PaginationMeta | null;

  loading: boolean;
  submitting: boolean;
  error: string | null;

  lastSubmitted: Testimonial | null;
}

export interface CreateTestimonialResponse {
  success: boolean;
  message: string;
  data: {
    testimonial: Testimonial;
  };
}

export interface GetPublicTestimonialsResponse {
  success: boolean;
  data: {
    testimonials: PublicTestimonial[];
    pagination: PaginationMeta;
  };
}

export interface GetTestimonialsResponse {
  success: boolean;
  data: {
    testimonials: Testimonial[];
    pagination: PaginationMeta;
  };
}

export interface TestimonialActionResponse {
  success: boolean;
  message: string;
  data: {
    testimonial: Testimonial;
  };
}

// Query params
export interface GetTestimonialsParams {
  status?: "all" | TestimonialStatus;
  page?: number;
  limit?: number;
}

export interface GetPublicTestimonialsParams {
  page?: number;
  limit?: number;
}
