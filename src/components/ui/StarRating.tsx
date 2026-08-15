import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  count?: number;
  showCount?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  count,
  showCount = true,
  size = 'md'
}) => {
  const starSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5 text-sage">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${starSizes[size]} ${
              star <= Math.round(rating)
                ? 'fill-sage text-sage'
                : 'fill-transparent text-sage/40'
            }`}
          />
        ))}
      </div>
      {showCount && (
        <span className={`${textSizes[size]} font-medium text-espresso/90`}>
          {rating.toFixed(1)} {count !== undefined && <span className="text-muted-brown font-normal">({count})</span>}
        </span>
      )}
    </div>
  );
};
