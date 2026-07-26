import { GET, POST, DELETE, PATCH } from "@/shared/utils/api-utils";
import TestimonialEndpoints from "@/endpoints/testimonial-endpoint";
import type {
  CreateTestimonialData,
  CreateTestimonialResponse,
  GetPublicTestimonialsResponse,
  GetPublicTestimonialsParams,
  GetTestimonialsResponse,
  GetTestimonialsParams,
  TestimonialActionResponse,
} from "./testimonialTypes";

const testimonialService = {
  create: async (data: CreateTestimonialData) => {
    const response = await POST<CreateTestimonialData>({
      URL: TestimonialEndpoints.create,
      body: data,
    });
    return response.data as CreateTestimonialResponse;
  },

  getPublic: async (params: GetPublicTestimonialsParams = {}) => {
    const response = await GET<undefined>({
      URL: TestimonialEndpoints.public,
      params: params as Record<string, unknown>,
    });
    return response.data as GetPublicTestimonialsResponse;
  },

  getAll: async (params: GetTestimonialsParams = {}) => {
    const response = await GET<undefined>({
      URL: TestimonialEndpoints.list,
      params: params as Record<string, unknown>,
    });
    return response.data as GetTestimonialsResponse;
  },

  updateStatus: async (
    id: string,
    status: "pending" | "approved" | "rejected",
  ) => {
    const response = await PATCH<{ status: string }>({
      URL: TestimonialEndpoints.updateStatus(id),
      body: { status },
    });
    return response.data as TestimonialActionResponse;
  },

  approve: async (id: string) => {
    const response = await PATCH<undefined>({
      URL: TestimonialEndpoints.approve(id),
    });
    return response.data as TestimonialActionResponse;
  },

  reject: async (id: string) => {
    const response = await PATCH<undefined>({
      URL: TestimonialEndpoints.reject(id),
    });
    return response.data as TestimonialActionResponse;
  },

  delete: async (id: string) => {
    const response = await DELETE<undefined>({
      URL: TestimonialEndpoints.delete(id),
    });
    return response.data;
  },
};

export default testimonialService;
