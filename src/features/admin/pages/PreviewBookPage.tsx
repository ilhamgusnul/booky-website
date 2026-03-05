import { useNavigate, useParams } from "react-router-dom";
import { useBookDetail } from "@/features/books/api/useBookDetail";
import { Navbar } from "@/components/shared/Navbar";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Star } from "lucide-react";

export function PreviewBookPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, isLoading } = useBookDetail(Number(id));

  const book = data?.data;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-12">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (!book) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-foreground mb-6 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Preview Book
        </button>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Cover Image */}
          <div className="w-48 h-72 rounded-xl overflow-hidden bg-muted shrink-0 mx-auto md:mx-0 border border-border">
            <img
              src={book.coverImage}
              alt={book.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Book Info */}
          <div className="flex-1 space-y-4">
            {book.category && (
              <span className="text-xs text-primary font-medium">
                {book.category.name}
              </span>
            )}
            <h1 className="text-display-sm font-bold text-foreground">
              {book.title}
            </h1>
            {book.author && (
              <p className="text-sm text-muted-foreground">
                {book.author.name}
              </p>
            )}

            {/* Rating */}
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-brand-accent-yellow fill-brand-accent-yellow" />
              <span className="text-sm font-semibold text-foreground">
                {book.rating?.toFixed(1) || "0.0"}
              </span>
            </div>

            {/* Stats */}
            <div className="flex gap-6 text-sm">
              <div>
                <p className="font-bold text-foreground">{book.totalCopies}</p>
                <p className="text-muted-foreground">Page</p>
              </div>
              <div>
                <p className="font-bold text-foreground">
                  {book.reviewCount || 0}
                </p>
                <p className="text-muted-foreground">Rating</p>
              </div>
              <div>
                <p className="font-bold text-foreground">
                  {book.borrowCount || 0}
                </p>
                <p className="text-muted-foreground">Reviews</p>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-sm font-bold text-foreground mb-2">
                Description
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {book.description || "No description."}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <Button variant="outline" className="rounded-full px-6">
                Add to Cart
              </Button>
              <Button className="rounded-full px-6">Borrow Book</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
