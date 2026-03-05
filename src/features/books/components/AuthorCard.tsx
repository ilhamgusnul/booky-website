import { Link } from "react-router-dom";
import type { PopularAuthor } from "@/features/authors/types";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { BookOpenIcon } from "@/components/shared/LocalIcons";

interface AuthorCardProps {
  author: PopularAuthor;
}

export function AuthorCard({ author }: AuthorCardProps) {
  return (
    <Link
      to={`/authors/${author.id}/books`}
      className="flex items-center gap-3 p-3 rounded-xl border border-border hover:bg-muted transition-colors bg-background"
    >
      <UserAvatar user={author} className="w-16 h-16 shrink-0" />
      <div className="min-w-0">
        <h4 className="text-sm font-bold text-foreground truncate">
          {author.name}
        </h4>
        <div className="flex items-center gap-1 text-sm font-medium text-brand-neutral-950 mt-0.5">
          <BookOpenIcon className="w-4 h-4 text-primary" />
          <span>{author.bookCount} books</span>
        </div>
      </div>
    </Link>
  );
}
