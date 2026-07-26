import { memo } from 'react';
import { RobustImage } from './RobustImage';
import { getInitials, getNameGradient } from '@/shared/utils/name-utils';

interface UserAvatarProps {
  imageUrl?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}

/**
 * User avatar component with fallback to initials
 */
export const UserAvatar = ({ 
  imageUrl, 
  name, 
  size = 'md',
  className = '',
  onClick
}: UserAvatarProps) => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base'
  };

  const trimmedPhotoUrl = imageUrl?.trim();
  const initials = getInitials(name);
  const gradient = getNameGradient(name);

  if (trimmedPhotoUrl) {
    return (
      <div className={`relative ${sizeClasses[size]} ${className}`}>
        <RobustImage
          src={trimmedPhotoUrl}
          alt={`${name}'s avatar`}
          className={`${sizeClasses[size]} rounded-full object-cover border-2 border-gray-200 ${onClick ? 'cursor-pointer hover:border-gray-300 transition-colors' : ''}`}
          onClick={onClick}
          fallback={
            <div
              className={`${sizeClasses[size]} rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-semibold ${onClick ? 'cursor-pointer hover:opacity-80 transition-opacity' : ''} ${className}`}
              onClick={onClick}
            >
              {initials}
            </div>
          }
        />
      </div>
    );
  }

  return (
    <div 
      className={`${sizeClasses[size]} rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-semibold ${onClick ? 'cursor-pointer hover:opacity-80 transition-opacity' : ''} ${className}`}
      onClick={onClick}
    >
      {initials}
    </div>
  );
};

export default memo(UserAvatar);
