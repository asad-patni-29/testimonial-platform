import { memo } from "react";
import { RobustImage } from "./RobustImage";
import { getInitials, getNameGradient } from "@/shared/utils/name-utils";

interface AvatarProps {
  name: string;
  photoUrl?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const Avatar = ({
  name,
  photoUrl,
  size = "md",
  className = "",
}: AvatarProps) => {
  const sizeClasses = {
    sm: "w-10 h-10 text-sm",
    md: "w-14 h-14 text-xl",
    lg: "w-20 h-20 text-2xl",
  };

  const initials = getInitials(name);
  const gradient = getNameGradient(name);
  const trimmedPhotoUrl = photoUrl?.trim();

  return (
    <div className="relative">
      {trimmedPhotoUrl ? (
        <RobustImage
          src={trimmedPhotoUrl}
          alt={name}
          className={`${sizeClasses[size]} rounded-full object-cover ring-4 ring-gray-100 ${className}`}
          fallback={
            <div
              className={`${sizeClasses[size]} rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-bold ring-4 ring-gray-100 ${className}`}
            >
              {initials}
            </div>
          }
        />
      ) : (
        <div
          className={`${sizeClasses[size]} rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-bold ring-4 ring-gray-100 ${className}`}
        >
          {initials}
        </div>
      )}
    </div>
  );
};

export default memo(Avatar);
