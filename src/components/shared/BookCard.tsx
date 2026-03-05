import { Link } from "react-router-dom";
import { StarRating } from "./StarRating";
import type { Book } from "@/features/books/types";

interface BookCardProps {
  book: Book;
}

export function BookCard({ book }: BookCardProps) {
  return (
    <Link to={`/books/${book.id}`} className="overflow-hidden group block shadow-sm rounded-xl">
      <div className="aspect-3/4 mb-3 bg-muted">
        <img
          src={book.coverImage}
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="px-2 pb-2 md:px-4 md:pb-4">
        <h3 className="text-sm font-bold text-foreground truncate">
          {book.title}
        </h3>
        <p className="text-xs text-muted-foreground truncate mt-0.5">
          {book.author?.name ?? "Unknown author"}
        </p>
        <StarRating rating={book.rating} className="mt-1" />
      </div>
    </Link>
  );
}
