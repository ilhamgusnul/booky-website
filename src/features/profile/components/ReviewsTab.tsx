import { useState } from "react";
import { useMyReviews } from "../api/useMyReviews";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { Pagination } from "@/components/shared/Pagination";
import { Input } from "@/components/ui/input";
import { Star, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDebounce } from "@/hooks/useDebounce";
import type { MyReview } from "../types";

export function ReviewsTab() {
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const debouncedQuery = useDebounce(searchQuery);

  const { data, isLoading } = useMyReviews({
    q: debouncedQuery || undefined,
    page,
    limit: 10,
  });

  const reviews = data?.data?.reviews || [];
  const pagination = data?.data?.pagination;

  return (
    <div className="space-y-6">
      <h2 className="text-md font-bold text-foreground">Reviews</h2>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search Reviews"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setPage(1);
          }}
          className="pl-10 rounded-full"
        />
      </div>

      {/* Review List */}
      {isLoading ? (
        <LoadingSpinner />
      ) : reviews.length === 0 ? (
        <EmptyState
          title="No reviews found"
          description="You haven't written any reviews yet."
        />
      ) : (
        <div className="divide-y divide-border">
          {reviews.map((review) => (
            <ReviewItem key={review.id} review={review} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination && (
        <Pagination pagination={pagination} onPageChange={setPage} />
      )}
    </div>
  );
}

function ReviewItem({ review }: { review: MyReview }) {
  return (
    <div className="py-6 first:pt-0 space-y-3">
      {/* Date */}
      <p className="text-xs text-muted-foreground">
        {new Date(review.createdAt).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
        {", "}
        {new Date(review.createdAt).toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </p>

      {/* Book Info */}
      <div className="flex items-start gap-3">
        <div className="w-14 h-20 rounded-lg overflow-hidden bg-muted shrink-0">
          <img
            src={review.book.coverImage}
            alt={review.book.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0 space-y-0.5">
          <h4 className="text-sm font-bold text-foreground truncate">
            {review.book.title}
          </h4>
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
      <p className="text-sm text-brand-neutral-700 leading-relaxed">
        {review.comment}
      </p>
    </div>
  );
}
