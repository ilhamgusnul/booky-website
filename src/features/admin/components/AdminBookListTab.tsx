import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAdminBooks } from "../api/useAdminBooks";
import { useDeleteBook } from "../api/useDeleteBook";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { Pagination } from "@/components/shared/Pagination";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Star, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDebounce } from "@/hooks/useDebounce";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import type { AdminBook } from "../types";

const STATUS_FILTERS = [
  { label: "All", value: "" },
  { label: "Available", value: "available" },
  { label: "Borrowed", value: "borrowed" },
  { label: "Returned", value: "returned" },
] as const;

export function AdminBookListTab() {
  const navigate = useNavigate();
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery);
  const deleteBook = useDeleteBook();

  const [deleteTarget, setDeleteTarget] = useState<AdminBook | null>(null);

  const { data, isLoading } = useAdminBooks({
    status: status || undefined,
    q: debouncedQuery || undefined,
    page,
    limit: 10,
  });

  const books = data?.data?.books || [];
  const pagination = data?.data?.pagination;

  const handleDelete = () => {
    if (!deleteTarget) return;
    deleteBook.mutate(deleteTarget.id, {
      onSuccess: () => setDeleteTarget(null),
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-md font-bold text-foreground">Book List</h2>

      <Button
        onClick={() => navigate("/admin/books/add")}
        className="rounded-full px-6"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Book
      </Button>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search book"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setPage(1);
          }}
          className="pl-10 rounded-full"
        />
      </div>

      {/* Status Filter */}
      <div className="flex flex-wrap gap-2">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => {
              setStatus(f.value);
              setPage(1);
            }}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium transition-colors border",
              status === f.value
                ? "bg-primary text-white border-primary"
                : "bg-background text-foreground border-border hover:bg-muted",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Book List */}
      {isLoading ? (
        <LoadingSpinner />
      ) : books.length === 0 ? (
        <EmptyState
          title="No books found"
          description="No books match your filters."
        />
      ) : (
        <div className="space-y-3">
          {books.map((book) => (
            <div
              key={book.id}
              className="flex items-start gap-4 p-4 rounded-xl border border-border bg-background"
            >
              <div className="w-16 h-22 rounded-lg overflow-hidden bg-muted shrink-0">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0 space-y-0.5">
                {book.category && (
                  <p className="text-xs text-muted-foreground">
                    {book.category.name}
                  </p>
                )}
                <h4 className="text-sm font-bold text-foreground truncate">
                  {book.title}
                </h4>
                {book.author && (
                  <p className="text-xs text-muted-foreground">
                    {book.author.name}
                  </p>
                )}
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-brand-accent-yellow fill-brand-accent-yellow" />
                  <span className="text-xs text-foreground">
                    {book.rating?.toFixed(1) || "0.0"}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate(`/admin/books/${book.id}/preview`)}
                  className="rounded-full text-xs"
                >
                  Preview
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate(`/admin/books/${book.id}/edit`)}
                  className="rounded-full text-xs"
                >
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setDeleteTarget(book)}
                  className="rounded-full text-xs text-destructive border-destructive hover:bg-destructive hover:text-white"
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination && (
        <Pagination pagination={pagination} onPageChange={setPage} />
      )}

      {/* Delete Confirmation Modal */}
      <Dialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete Book</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{deleteTarget?.title}"? This
              action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 pt-4">
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              className="rounded-full"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteBook.isPending}
              className="rounded-full"
            >
              {deleteBook.isPending ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
