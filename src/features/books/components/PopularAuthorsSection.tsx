import { AuthorCard } from "./AuthorCard";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { usePopularAuthors } from "@/features/authors/api/usePopularAuthors";

export function PopularAuthorsSection() {
  const { data, isLoading } = usePopularAuthors(4);
  const authors = data?.data?.authors || [];

  if (isLoading) return <LoadingSpinner />;
  if (authors.length === 0) return null;

  return (
    <section className="w-full mb-12">
      <h2 className="text-display-xs sm:text-display-sm font-bold text-foreground mb-6">
        Popular Authors
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {authors.map((author) => (
          <AuthorCard key={author.id} author={author} />
        ))}
      </div>
    </section>
  );
}
