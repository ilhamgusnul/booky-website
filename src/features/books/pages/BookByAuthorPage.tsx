import { useState } from "react";
import { useParams } from "react-router-dom";
import { useBooksByAuthor } from "@/features/authors/api/useBooksByAuthor";
import { AuthorProfile } from "@/features/authors/components/AuthorProfile";
import { BookGrid } from "@/components/shared/BookGrid";
import { Pagination } from "@/components/shared/Pagination";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";

export function BookByAuthorPage() {
  const { id } = useParams<{ id: string }>();
  const [page, setPage] = useState(1);

  const { data, isLoading } = useBooksByAuthor(Number(id), page);

  const author = data?.data?.author;
  const bookCount = data?.data?.bookCount || 0;
  const books = data?.data?.books || [];
  const pagination = data?.data?.pagination;

  if (isLoading) return <LoadingSpinner className="min-h-[50vh]" />;

  return (
    <div className="container mx-auto px-4 py-6 space-y-8">
      {author && <AuthorProfile author={author} bookCount={bookCount} />}

      <section>
        <h2 className="text-display-xs sm:text-display-sm font-bold text-foreground mb-6">
          Book List
        </h2>

        {books.length === 0 ? (
          <EmptyState
            title="No books found"
            description="This author doesn't have any books yet."
          />
        ) : (
          <>
            <BookGrid books={books} />
            {pagination && (
              <Pagination
                pagination={pagination}
                onPageChange={setPage}
                className="mt-8"
              />
            )}
          </>
        )}
      </section>
    </div>
  );
}
