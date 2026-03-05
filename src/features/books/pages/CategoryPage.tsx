import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useBooks } from "../api/useBooks";
import { BookGrid } from "@/components/shared/BookGrid";
import { Pagination } from "@/components/shared/Pagination";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { FilterSidebar } from "../components/FilterSidebar";

export function CategoryPage() {
  const [searchParams] = useSearchParams();
  const initialCategoryId = searchParams.get("categoryId");

  const [categoryId, setCategoryId] = useState<number | null>(
    initialCategoryId ? Number(initialCategoryId) : null,
  );
  const [minRating, setMinRating] = useState<number | null>(null);
  const [page, setPage] = useState(1);

  const { data, isLoading } = useBooks({
    categoryId: categoryId || undefined,
    minRating: minRating || undefined,
    page,
    limit: 8,
  });

  const books = data?.data?.books || [];
  const pagination = data?.data?.pagination;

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
            setPage(1);
          }}
          selectedMinRating={minRating}
          onRatingChange={(r) => {
            setMinRating(r);
            setPage(1);
          }}
        />

        <div className="flex-1 min-w-0">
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
              {pagination && (
                <Pagination
                  pagination={pagination}
                  onPageChange={setPage}
                  className="mt-8"
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
