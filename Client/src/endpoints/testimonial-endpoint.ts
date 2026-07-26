const TestimonialEndpoints = {
  create: '/testimonials',
  public: '/testimonials/public',
  list: '/testimonials',
  updateStatus: (id: string) => `/testimonials/${id}/status`, // Unified endpoint (recommended)
  approve: (id: string) => `/testimonials/${id}/approve`,     // Legacy - deprecated
  reject: (id: string) => `/testimonials/${id}/reject`,       // Legacy - deprecated
  delete: (id: string) => `/testimonials/${id}`,
} as const;

export default TestimonialEndpoints;
