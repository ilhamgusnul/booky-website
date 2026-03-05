import { useState } from "react";
import { useAdminLoans } from "../api/useAdminLoans";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { Pagination } from "@/components/shared/Pagination";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
import { useDebounce } from "@/hooks/useDebounce";
import type { AdminLoan } from "../types";

const STATUS_FILTERS = [
  { label: "All", value: "" },
  { label: "Active", value: "active" },
  { label: "Returned", value: "returned" },
  { label: "Overdue", value: "overdue" },
] as const;

const STATUS_DISPLAY: Record<string, { label: string; color: string }> = {
  BORROWED: { label: "Active", color: "text-green-600" },
  LATE: { label: "Overdue", color: "text-red-600" },
  RETURNED: { label: "Returned", color: "text-red-500" },
};

export function AdminBorrowedTab() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery);

  const { data, isLoading } = useAdminLoans({
    status: status || undefined,
    q: debouncedQuery || undefined,
    page,
    limit: 10,
  });

  const loans = data?.data?.loans || [];
  const pagination = data?.data?.pagination;

  return (
    <div className="space-y-6">
      <h2 className="text-md font-bold text-foreground">Borrowed List</h2>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search"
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

      {/* Loan List */}
      {isLoading ? (
        <LoadingSpinner />
      ) : loans.length === 0 ? (
        <EmptyState
          title="No loans found"
          description="No borrowed books match your filters."
        />
      ) : (
        <div className="space-y-6">
          {loans.map((loan) => (
            <AdminLoanCard key={loan.id} loan={loan} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination && (
        <Pagination pagination={pagination} onPageChange={setPage} />
      )}
    </div>
  );
}

function AdminLoanCard({ loan }: { loan: AdminLoan }) {
  const statusInfo = STATUS_DISPLAY[loan.status] || {
    label: loan.status,
    color: "text-foreground",
  };

  return (
    <div className="space-y-3">
      {/* Status + Due Date Header */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Status</span>
          <span className={cn("font-semibold", statusInfo.color)}>
            {statusInfo.label}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Due Date</span>
          <span className="text-destructive font-semibold">
            {formatDate(loan.dueAt, "D MMMM YYYY")}
          </span>
        </div>
      </div>

      {/* Loan Card */}
      <div className="flex items-start gap-4 p-4 rounded-xl border border-border bg-background">
        <div className="w-16 h-22 rounded-lg overflow-hidden bg-muted shrink-0">
          <img
            src={loan.book.coverImage}
            alt={loan.book.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0 space-y-0.5">
          <h4 className="text-sm font-bold text-foreground truncate">
            {loan.book.title}
          </h4>
          <p className="text-xs text-muted-foreground">
            {formatDate(loan.borrowedAt)}
            {" · Duration "}
            {loan.durationDays} Days
          </p>
        </div>
        <div className="text-right shrink-0 space-y-0.5">
          <p className="text-xs text-muted-foreground">borrower's name</p>
          <p className="text-sm font-semibold text-foreground">
            {loan.borrower.name}
          </p>
        </div>
      </div>
    </div>
  );
}
