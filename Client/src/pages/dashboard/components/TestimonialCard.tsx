import { TestimonialHeader } from './TestimonialHeader';
import { TestimonialContent } from './TestimonialContent';
import { TestimonialActions } from './TestimonialActions';
import type { Testimonial } from '@/features/testimonial/testimonialTypes';
import { memo } from 'react';

interface TestimonialCardProps {
  testimonial: Testimonial;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onDelete: (id: string, name: string) => void;
  isLoading?: boolean;
  actionLoading?: string | null;
}

/**
 * Complete testimonial card component for dashboard display with modern compact design
 */
export const TestimonialCard = ({
  testimonial,
  onApprove,
  onReject,
  onDelete,
  isLoading = false,
  actionLoading,
}: TestimonialCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-lg hover:border-gray-200 transition-all duration-200 h-full flex flex-col">
      <TestimonialHeader testimonial={testimonial} />
      
      <TestimonialContent testimonial={testimonial} />
      
      <TestimonialActions
        testimonial={testimonial}
        onApprove={onApprove}
        onReject={onReject}
        onDelete={onDelete}
        isLoading={isLoading}
        actionLoading={actionLoading}
      />
    </div>
  );
};

export default memo(TestimonialCard);