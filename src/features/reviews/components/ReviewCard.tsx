import type { Review } from "../types";
import { Star } from "lucide-react";
import { cn, formatDateTime } from "@/lib/utils";
import { UserAvatar } from "@/components/shared/UserAvatar";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="p-4 rounded-xl border border-border shadow-xs bg-background space-y-3">
      {/* Header */}
      <div className="flex items-center gap-3">
        <UserAvatar user={review.user} className="w-12 h-12" />
        <div>
          <h4 className="text-sm font-bold text-foreground">
            {review.user.name}
          </h4>
          {review.createdAt && (
            <p className="text-xs text-muted-foreground">
              {formatDateTime(review.createdAt)}
            </p>
          )}
        </div>
      </div>

      {/* Stars */}
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "w-4 h-4",
              i < review.star
                ? "text-brand-accent-yellow fill-brand-accent-yellow"
                : "text-brand-neutral-300",
            )}
          />
        ))}
      </div>

      {/* Comment */}
      <p className="text-sm font-medium text-brand-neutral-700">{review.comment}</p>
    </div>
  );
}
