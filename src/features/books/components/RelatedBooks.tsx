import { BookGrid } from "@/components/shared/BookGrid";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { useRelatedBooks } from "../api/useRelatedBooks";

interface RelatedBooksProps {
  categoryId: number;
  excludeBookId: number;
}

export function RelatedBooks({ categoryId, excludeBookId }: RelatedBooksProps) {
  const { data, isLoading } = useRelatedBooks(categoryId, excludeBookId);
  const books = data?.data?.books || [];

  if (isLoading) return <LoadingSpinner />;
  if (books.length === 0) return null;

  return (
    <section>
      <h2 className="text-display-xs sm:text-display-sm font-bold text-foreground mb-6">
        Related Books
      </h2>
      <BookGrid books={books} />
    </section>
  );
}
