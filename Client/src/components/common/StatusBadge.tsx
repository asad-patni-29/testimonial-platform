import { TestimonialStatus } from '@/features/testimonial/testimonialTypes';
import { getStatusBadgeClasses, getStatusText } from '@/shared/utils/status-utils';
import { memo } from 'react';

interface StatusBadgeProps {
  status: TestimonialStatus;
  className?: string;
}

/**
 * A reusable status badge component for displaying testimonial status
 */
export const StatusBadge = ({ status, className = '' }: StatusBadgeProps) => {
  const classes = getStatusBadgeClasses(status);
  const text = getStatusText(status);

  return (
    <span className={`${classes} ${className}`}>
      {text}
    </span>
  );
};

export default memo(StatusBadge);
