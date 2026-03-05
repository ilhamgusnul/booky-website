import type { Author } from "@/features/authors/types";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { BookOpenIcon } from "@/components/shared/LocalIcons";

interface AuthorProfileProps {
  author: Author;
  bookCount: number;
}

export function AuthorProfile({ author, bookCount }: AuthorProfileProps) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/50">
      <UserAvatar
        user={author}
        className="w-14 h-14 shrink-0"
        fallbackClassName="text-lg"
      />
      <div>
        <h2 className="text-md font-bold text-foreground">{author.name}</h2>
        <div className="flex items-center gap-1 text-sm text-muted-foreground mt-0.5">
          <BookOpenIcon className="w-4 h-4 text-primary" />
          <span>{bookCount} books</span>
        </div>
      </div>
    </div>
  );
}
