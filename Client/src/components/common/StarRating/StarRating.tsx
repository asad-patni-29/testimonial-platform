import { useState } from 'react';
import { FaStar } from 'react-icons/fa';

interface StarRatingProps {
  value: number;
  onChange: (rating: number) => void;
  error?: string;
  disabled?: boolean;
}

const StarRating = ({ value, onChange, error, disabled = false }: StarRatingProps) => {
  const [hoverRating, setHoverRating] = useState<number>(0);

  return (
    <div>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            disabled={disabled}
            onClick={() => !disabled && onChange(star)}
            onMouseEnter={() => !disabled && setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            className={`text-3xl transition-all duration-150 ${
              disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-110'
            }`}
          >
            <FaStar
              className={
                star <= (hoverRating || value)
                  ? 'text-yellow-400 drop-shadow-sm'
                  : 'text-gray-300'
              }
            />
          </button>
        ))}
        {value > 0 && (
          <span className="ml-2 text-sm font-medium text-gray-700">
            {value} {value === 1 ? 'star' : 'stars'}
          </span>
        )}
      </div>
      {error && (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      )}
    </div>
  );
};

export default StarRating;
