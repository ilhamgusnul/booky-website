import { ReviewCard } from "./ReviewCard";
import { LoadMoreButton } from "@/components/shared/LoadMoreButton";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { useBookReviews } from "../api/useBookReviews";

interface ReviewListProps {
  bookId: number;
}

export function ReviewList({ bookId }: ReviewListProps) {
  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useBookReviews(bookId);

  const reviews = data?.pages.flatMap((page) => page.data.reviews) || [];

  if (isLoading) return <LoadingSpinner />;

  if (reviews.length === 0) {
    return (
      <p className="text-sm text-muted-foreground py-8 text-center">
        No reviews yet. Be the first to review this book!
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
      {hasNextPage && (
        <LoadMoreButton
          onClick={() => fetchNextPage()}
          isLoading={isFetchingNextPage}
          className="mt-4"
        />
      )}
    </div>
  );
}
