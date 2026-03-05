import type { BookDetail } from "../api/useBookDetail";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useAddToCart } from "@/features/cart/api/useAddToCart";
import { useBorrowBook } from "@/features/loans/api/useBorrowBook";
import { useAppSelector } from "@/store/hooks";

interface BookInfoProps {
  book: BookDetail;
}

export function BookInfo({ book }: BookInfoProps) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const addToCart = useAddToCart();
  const borrowBook = useBorrowBook();

  const handleBorrow = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    const returnDate = new Date();
    returnDate.setDate(returnDate.getDate() + 7);
    borrowBook.mutate(
      { bookId: book.id, days: 7 },
      {
        onSuccess: () => {
          navigate(`/success?returnDate=${returnDate.toISOString()}`);
        },
      },
    );
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    addToCart.mutate(book.id);
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Cover Image */}
      <div className="mx-auto md:mx-0">
        <div className="w-[212px] h-[318px] md:w-[321px] md:h-[482px] border-6 border-brand-neutral-200 overflow-hidden bg-muted">
          <img
            src={book.coverImage}
            alt={book.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Book Details */}
      <div className="flex-1 space-y-4">
        {/* Category label */}
        <span className="text-xs font-bold uppercase tracking-wide border p-2 rounded-md">
          {book.category.name}
        </span>

        {/* Title */}
        <h1 className="text-display-sm sm:text-display-md font-bold text-foreground leading-tight">
          {book.title}
        </h1>

        {/* Author */}
        <Link
          to={`/authors/${book.author.id}/books`}
          className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
        >
          {book.author.name}
        </Link>

        {/* Star Rating */}
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 text-brand-accent-yellow fill-brand-accent-yellow" />
          <span className="text-sm font-semibold text-foreground">
            {book.rating.toFixed(1)}
          </span>
        </div>

        {/* Stats Row */}
        <div className="flex items-center gap-6">
          <div className="text-center">
            <p className="text-display-xs font-bold text-foreground">
              {book.totalCopies}
            </p>
            <p className="text-xs font-medium text-muted-foreground">Page</p>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <p className="text-display-xs font-bold text-foreground">
              {book.rating ? (book.rating * book.reviewCount).toFixed(0) : 0}
            </p>
            <p className="text-xs font-medium text-muted-foreground">Rating</p>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <p className="text-display-xs font-bold text-foreground">
              {book.reviewCount}
            </p>
            <p className="text-xs font-medium text-muted-foreground">Reviews</p>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2 pt-2">
          <h3 className="text-sm font-bold text-foreground">Description</h3>
          <p className="text-sm font-medium text-brand-neutral-700 leading-relaxed">
            {book.description}
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-3 pt-2">
          <Button
            variant="outline"
            onClick={handleAddToCart}
            disabled={addToCart.isPending}
            className="rounded-full px-8 h-11 font-semibold"
          >
            {addToCart.isPending ? "Adding..." : "Add to Cart"}
          </Button>
          <Button
            onClick={handleBorrow}
            disabled={borrowBook.isPending || book.availableCopies === 0}
            className="rounded-full px-8 h-11 font-semibold"
          >
            {borrowBook.isPending ? "Borrowing..." : "Borrow Book"}
          </Button>
        </div>
      </div>
    </div>
  );
}
