import { BookCard } from "./BookCard";
import type { Book } from "@/features/books/types";
import { cn } from "@/lib/utils";

interface BookGridProps {
  books: Book[];
  className?: string;
}

export function BookGrid({ books, className }: BookGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-6",
        className,
      )}
    >
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
