import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  className?: string;
  showValue?: boolean;
  size?: number;
}

export function StarRating({
  rating,
  className,
  showValue = true,
  size = 14,
}: StarRatingProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <Star
        className="text-brand-accent-yellow fill-brand-accent-yellow"
        style={{ width: size, height: size }}
      />
      {showValue && (
        <span className="text-xs font-semibold text-foreground">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
