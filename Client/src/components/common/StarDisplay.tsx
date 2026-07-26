import { memo } from 'react';
import { FaStar } from 'react-icons/fa';

interface StarDisplayProps {
  rating: number;
  showRating?: boolean;
  className?: string;
  starSize?: 'sm' | 'md' | 'lg';
}

/**
 * A read-only star display component for showing testimonial ratings
 */
export const StarDisplay = ({ 
  rating, 
  showRating = true, 
  className = '',
  starSize = 'sm'
}: StarDisplayProps) => {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          className={`${sizeClasses[starSize]} ${
            star <= rating ? 'text-yellow-400' : 'text-gray-300'
          }`}
        />
      ))}
      {showRating && (
        <span className="text-sm text-gray-600 ml-1">({rating})</span>
      )}
    </div>
  );
};

export default memo(StarDisplay);
