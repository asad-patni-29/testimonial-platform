import { FaCheck, FaTimes, FaTrash, FaSpinner } from 'react-icons/fa';
import { TestimonialStatus } from '@/features/testimonial/testimonialTypes';
import type { Testimonial } from '@/features/testimonial/testimonialTypes';

interface TestimonialActionsProps {
  testimonial: Testimonial;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onDelete: (id: string, name: string) => void;
  isLoading?: boolean;
  actionLoading?: string | null;
}

/**
 * Action buttons component for testimonial card with compact modern design
 */
export const TestimonialActions = ({
  testimonial,
  onApprove,
  onReject,
  onDelete,
  isLoading = false,
  actionLoading,
}: TestimonialActionsProps) => {
  const isCurrentTestimonialLoading = actionLoading === testimonial._id;

  return (
    <div className="flex items-center justify-between gap-2 pt-3 mt-3 border-t border-gray-100">
      <div className="flex gap-2">
        {/* Approve Button */}
        {testimonial.status !== TestimonialStatus.APPROVED && (
          <button
            onClick={() => onApprove(testimonial._id)}
            disabled={isLoading || isCurrentTestimonialLoading}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isCurrentTestimonialLoading ? (
              <FaSpinner className="animate-spin text-xs" />
            ) : (
              <FaCheck className="text-xs" />
            )}
            Approve
          </button>
        )}

        {/* Reject Button */}
        {testimonial.status !== TestimonialStatus.REJECTED && (
          <button
            onClick={() => onReject(testimonial._id)}
            disabled={isLoading || isCurrentTestimonialLoading}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isCurrentTestimonialLoading ? (
              <FaSpinner className="animate-spin text-xs" />
            ) : (
              <FaTimes className="text-xs" />
            )}
            Reject
          </button>
        )}
      </div>

      {/* Delete Button */}
      <button
        onClick={() => onDelete(testimonial._id, testimonial.name)}
        disabled={isLoading || isCurrentTestimonialLoading}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-500 text-white text-sm rounded-lg hover:bg-gray-600 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        title="Delete testimonial"
      >
        {isCurrentTestimonialLoading ? (
          <FaSpinner className="animate-spin text-xs" />
        ) : (
          <FaTrash className="text-xs" />
        )}
        Delete
      </button>
    </div>
  );
};

export default TestimonialActions;