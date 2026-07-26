import React, { useState, useEffect, memo } from 'react';

interface RobustImageProps {
  src: string;
  alt: string;
  className?: string;
  onClick?: () => void;
  title?: string;
  onLoad?: () => void;
  onError?: () => void;
  fallback?: React.ReactNode;
}

/**
 * A robust image component that tries multiple URL formats and provides better error handling
 */
export const RobustImage = ({ 
  src, 
  alt, 
  className = '', 
  onClick, 
  title,
  onLoad,
  onError,
  fallback,
}: RobustImageProps) => {
  const [hasError, setHasError] = useState(false);
  console.log(src, "src");
  

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const handleError = () => {
    setHasError(true);
    onError?.();
  };

  if (hasError) {
    if (fallback) {
      return <>{fallback}</>;
    }

    return (
      <div className={`bg-gray-100 flex items-center justify-center ${className}`}>
        <span className="text-gray-500 text-sm">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onLoad={onLoad}
      onError={handleError}
      onClick={onClick}
      title={title}
    />
  );
};



export default memo(RobustImage);
