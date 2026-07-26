import { TestimonialCard } from './TestimonialCard';
import type { Testimonial } from '@/features/testimonial/testimonialTypes';

interface TestimonialListProps {
  testimonials: Testimonial[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onDelete: (id: string, name: string) => void;
  isLoading?: boolean;
  actionLoading?: string | null;
}

/**
 * List component for rendering multiple testimonial cards in a modern grid layout
 */
export const TestimonialList = ({
  testimonials,
  onApprove,
  onReject,
  onDelete,
  isLoading = false,
  actionLoading,
}: TestimonialListProps) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {testimonials.map((testimonial: Testimonial) => (
        <TestimonialCard
          key={testimonial._id}
          testimonial={testimonial}
          onApprove={onApprove}
          onReject={onReject}
          onDelete={onDelete}
          isLoading={isLoading}
          actionLoading={actionLoading}
        />
      ))}
    </div>
  );
};

export default TestimonialList;