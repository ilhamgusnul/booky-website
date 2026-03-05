import { useState } from "react";
import { useMyLoans } from "../api/useMyLoans";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadMoreButton } from "@/components/shared/LoadMoreButton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
import { ReviewModal } from "./ReviewModal";
import { Separator } from "@/components/ui/separator";
import type { Loan } from "../types";

const STATUS_FILTERS = [
  { label: "All", value: "" },
  { label: "Active", value: "BORROWED" },
  { label: "Returned", value: "RETURNED" },
  { label: "Overdue", value: "LATE" },
] as const;

const STATUS_DISPLAY: Record<string, { label: string; color: string }> = {
  BORROWED: { label: "Active", color: "text-green-600" },
  LATE: { label: "Overdue", color: "text-red-600" },
  RETURNED: { label: "Returned", color: "text-red-500" },
};

export function BorrowedListTab() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [allLoans, setAllLoans] = useState<Loan[]>([]);

  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewBookId, setReviewBookId] = useState(0);

  const { data, isLoading, isFetching } = useMyLoans({
    status: status || undefined,
    page,
    limit: 10,
  });

  const currentLoans = data?.data?.loans || [];
  const pagination = data?.data?.pagination;
  const displayLoans =
    page === 1 ? currentLoans : [...allLoans, ...currentLoans];

  const handleLoadMore = () => {
    setAllLoans(displayLoans);
    setPage((p) => p + 1);
  };

  const handleFilterChange = (value: string) => {
    setStatus(value);
    setPage(1);
    setAllLoans([]);
  };

  const canLoadMore = pagination ? page < pagination.totalPages : false;

  const openReviewModal = (bookId: number) => {
    setReviewBookId(bookId);
    setReviewModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-md font-bold text-foreground">Borrowed List</h2>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search book"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 rounded-full"
        />
      </div>

      {/* Status Filter */}
      <div className="flex flex-wrap gap-2">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => handleFilterChange(f.value)}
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

      {/* Loan List */}
      {isLoading && page === 1 ? (
        <LoadingSpinner />
      ) : displayLoans.length === 0 ? (
        <EmptyState
          title="No loans found"
          description="You haven't borrowed any books yet."
        />
      ) : (
        <div className="space-y-4">
          {displayLoans.map((loan) => {
            const statusInfo = STATUS_DISPLAY[loan.status] || {
              label: loan.status,
              color: "text-foreground",
            };
            return (
              <div key={loan.id} className="space-y-3">
                {/* Status + Due Date Header */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground font-medium">
                      Status
                    </span>
                    <span
                      className={cn(
                        "font-semibold px-2 py-0.5 rounded-full text-xs",
                        statusInfo.color,
                        loan.status === "BORROWED"
                          ? "bg-green-50"
                          : loan.status === "LATE"
                            ? "bg-red-50"
                            : "bg-muted",
                      )}
                    >
                      {statusInfo.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground font-medium">
                      Due Date
                    </span>
                    <span className="text-destructive font-semibold text-xs bg-red-50 px-2 py-0.5">
                      {formatDate(loan.dueAt, "D MMMM YYYY")}
                    </span>
                  </div>
                </div>

                <Separator />

                {/* Book Card */}
                <div className="flex items-center gap-4">
                  <div className="w-[72px] h-[100px] overflow-hidden bg-muted shrink-0">
                    <img
                      src={loan.book.coverImage}
                      alt={loan.book.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    {loan.book.category && (
                      <span className="text-xs font-semibold border border-border px-2 py-0.5 rounded-md inline-block">
                        {loan.book.category.name}
                      </span>
                    )}
                    <h4 className="text-sm font-bold text-foreground">
                      {loan.book.title}
                    </h4>
                    {loan.book.author && (
                      <p className="text-xs text-muted-foreground">
                        {loan.book.author.name}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      {formatDate(loan.borrowedAt)} · Duration {loan.duration}{" "}
                      Days
                    </p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => openReviewModal(loan.book.id)}
                    className="rounded-full px-5 shrink-0"
                  >
                    Give Review
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Load More */}
      {canLoadMore && (
        <LoadMoreButton
          onClick={handleLoadMore}
          isLoading={isFetching && page > 1}
          className="mt-4"
        />
      )}

      {/* Review Modal */}
      <ReviewModal
        bookId={reviewBookId}
        open={reviewModalOpen}
        onOpenChange={setReviewModalOpen}
      />
    </div>
  );
}
