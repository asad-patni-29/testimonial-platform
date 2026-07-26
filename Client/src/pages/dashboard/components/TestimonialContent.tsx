import { useState } from 'react';
import type { Testimonial } from '@/features/testimonial/testimonialTypes';
import { ImageModal } from '@/components/common';

interface TestimonialContentProps {
  testimonial: Testimonial;
}

/**
 * Content component for testimonial card displaying the text in a compact layout
 */
export const TestimonialContent = ({ testimonial }: TestimonialContentProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  
  const textLimit = 150;
  const shouldTruncate = testimonial.text.length > textLimit;
  const displayText = shouldTruncate && !isExpanded 
    ? testimonial.text.substring(0, textLimit) + '...' 
    : testimonial.text;

  return (
    <>
      <div className="flex-1 space-y-3">
        {/* Testimonial Text */}
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-gray-700 text-sm leading-relaxed">
            {displayText}
          </p>
          {shouldTruncate && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-blue-600 hover:text-blue-800 text-xs font-medium mt-1 transition-colors"
            >
              {isExpanded ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>
      </div>

      {/* Image Modal */}
      {testimonial.photoUrl && (
        <ImageModal
          isOpen={showImageModal}
          imageUrl={testimonial.photoUrl}
          onClose={() => setShowImageModal(false)}
          alt={`Photo from ${testimonial.name}'s testimonial`}
        />
      )}
    </>
  );
};

export default TestimonialContent;