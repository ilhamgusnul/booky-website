import { BookGrid } from "@/components/shared/BookGrid";
import { LoadMoreButton } from "@/components/shared/LoadMoreButton";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { useRecommendedBooks } from "../api/useRecommendedBooks";

export function RecommendationSection() {
  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useRecommendedBooks();

  const books = data?.pages.flatMap((page) => page.data.books) || [];

  return (
    <section className="w-full">
      <h2 className="text-display-xs sm:text-display-sm font-bold text-foreground mb-6">
        Recommendation
      </h2>

      {isLoading ? (
        <LoadingSpinner />
      ) : books.length === 0 ? (
        <EmptyState
          title="No recommendations"
          description="Check back later for new book recommendations."
        />
      ) : (
        <>
          <BookGrid books={books} />
          {hasNextPage && (
            <LoadMoreButton
              onClick={() => fetchNextPage()}
              isLoading={isFetchingNextPage}
              className="mt-8"
            />
          )}
        </>
      )}
    </section>
  );
}
