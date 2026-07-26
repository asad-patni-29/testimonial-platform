import { TestimonialStatus } from "@/features/testimonial/testimonialTypes";

export const getStatusBadge = (status: TestimonialStatus) => {
  switch (status) {
    case TestimonialStatus.PENDING:
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
          Pending
        </span>
      );
    case TestimonialStatus.APPROVED:
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
          Approved
        </span>
      );
    case TestimonialStatus.REJECTED:
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
          Rejected
        </span>
      );
  }
};

export const getStatusBadgeClasses = (status: TestimonialStatus): string => {
  const baseClasses =
    "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium";

  switch (status) {
    case TestimonialStatus.PENDING:
      return `${baseClasses} bg-yellow-100 text-yellow-800`;
    case TestimonialStatus.APPROVED:
      return `${baseClasses} bg-green-100 text-green-800`;
    case TestimonialStatus.REJECTED:
      return `${baseClasses} bg-red-100 text-red-800`;
    default:
      return `${baseClasses} bg-gray-100 text-gray-800`;
  }
};

export const getStatusText = (status: TestimonialStatus): string => {
  switch (status) {
    case TestimonialStatus.PENDING:
      return "Pending";
    case TestimonialStatus.APPROVED:
      return "Approved";
    case TestimonialStatus.REJECTED:
      return "Rejected";
    default:
      return "Unknown";
  }
};
