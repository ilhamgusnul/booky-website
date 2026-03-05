import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounce } from "@/hooks/useDebounce";
import { useBooksInfinite } from "../api/useBooksInfinite";
import { BookGrid } from "@/components/shared/BookGrid";
import { LoadMoreButton } from "@/components/shared/LoadMoreButton";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { FilterSidebar } from "../components/FilterSidebar";

export function SearchPage() {
  const [searchParams] = useSearchParams();
  const initialCategoryId = searchParams.get("categoryId");

  const [categoryId, setCategoryId] = useState<number | null>(
    initialCategoryId ? Number(initialCategoryId) : null,
  );
  const [minRating, setMinRating] = useState<number | null>(null);

  const searchQuery = searchParams.get("q") || "";
  const debouncedQuery = useDebounce(searchQuery, 300);

  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useBooksInfinite({
      q: debouncedQuery || undefined,
      categoryId: categoryId || undefined,
      minRating: minRating || undefined,
      limit: 8,
    });

  const books = data?.pages.flatMap((page) => page.data.books) ?? [];

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-display-sm sm:text-display-md font-bold text-foreground mb-6">
        Book List
      </h1>

      <div className="flex flex-col md:flex-row gap-8">
        <FilterSidebar
          selectedCategoryId={categoryId}
          onCategoryChange={(id) => {
            setCategoryId(id);
          }}
          selectedMinRating={minRating}
          onRatingChange={(r) => {
            setMinRating(r);
          }}
        />

        <div className="flex-1 min-w-0 space-y-8 mb-12">
          {isLoading ? (
            <LoadingSpinner />
          ) : books.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              <BookGrid
                books={books}
                className="grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
              />
              {hasNextPage && (
                <LoadMoreButton
                  onClick={() => fetchNextPage()}
                  isLoading={isFetchingNextPage}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
