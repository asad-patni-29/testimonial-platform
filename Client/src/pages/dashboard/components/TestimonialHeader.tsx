import { StatusBadge, StarDisplay, UserAvatar } from '@/components/common';
import { dateFormatter } from '@/shared/utils/date-utils';
import type { Testimonial } from '@/features/testimonial/testimonialTypes';

interface TestimonialHeaderProps {
  testimonial: Testimonial;
}

/**
 * Header component for testimonial card displaying name, status, metadata, rating, and user avatar
 */
export const TestimonialHeader = ({ testimonial }: TestimonialHeaderProps) => {
  return (
    <div className="mb-3">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {/* User Avatar */}
          <UserAvatar
            imageUrl={testimonial.photoUrl}
            name={testimonial.name}
            size="md"
          />
          
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold text-gray-900 truncate">
                {testimonial.name}
              </h3>
              <StatusBadge status={testimonial.status} />
            </div>
          </div>
        </div>
        <StarDisplay rating={testimonial.rating} />
      </div>
      
      <div className="grid gap-2 text-sm text-gray-600 sm:grid-cols-2">
        {testimonial.company && (
          <div className="flex items-center gap-2 truncate">
            <span className="font-semibold text-gray-700">Company:</span>
            <span className="truncate">{testimonial.company}</span>
          </div>
        )}
        <div className="flex items-center gap-2 truncate">
          <span className="font-semibold text-gray-700">Email: </span>
          <span className="truncate">{testimonial.email}</span>
        </div>
        <div className="flex items-center gap-2 sm:col-span-2">
          <span className="font-semibold text-gray-700">Date:</span>
          <span>{dateFormatter(testimonial.createdAt, 'MMM D, YYYY')}</span>
        </div>
      </div>
    </div>
  );
};

export default TestimonialHeader;