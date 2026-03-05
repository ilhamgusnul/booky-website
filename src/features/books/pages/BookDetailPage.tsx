import { useParams } from "react-router-dom";
import { useBookDetail } from "../api/useBookDetail";
import { BookInfo } from "../components/BookInfo";
import { RelatedBooks } from "../components/RelatedBooks";
import { ReviewList } from "@/features/reviews/components/ReviewList";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Star } from "lucide-react";
import { AppBreadcrumb } from "@/components/shared/AppBreadcrumb";

export function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const bookId = Number(id);
  const { data, isLoading } = useBookDetail(bookId);

  if (isLoading) return <LoadingSpinner className="min-h-[50vh]" />;

  const book = data?.data;
  if (!book) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-display-sm font-bold text-foreground">
          Book not found
        </h2>
        <p className="text-muted-foreground mt-2">
          The book you're looking for doesn't exist.
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 space-y-10">
      {/* Breadcrumbs */}
      <AppBreadcrumb
        items={[
          { label: "Home", to: "/" },
          {
            label: book.category.name,
            to: `/search?categoryId=${book.category.id}`,
          },
          { label: book.title },
        ]}
      />

      {/* Book Info Section */}
      <BookInfo book={book} />

      {/* Divider */}
      <hr className="border-border" />

      {/* Reviews Section */}
      <section>
        <div className="mb-6 space-y-1">
          <h2 className="text-display-xs sm:text-display-sm font-bold text-foreground">
            Review
          </h2>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-brand-accent-yellow fill-brand-accent-yellow" />
            <span className="text-sm font-semibold text-foreground">
              {book.rating.toFixed(1)}
            </span>
            <span className="text-sm font-semibold">
              ({book.reviewCount} Ulasan)
            </span>
          </div>
        </div>
        <ReviewList bookId={bookId} />
      </section>

      {/* Divider */}
      <hr className="border-border" />

      {/* Related Books */}
      <RelatedBooks categoryId={book.category.id} excludeBookId={book.id} />
    </div>
  );
}
