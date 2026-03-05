import { useState } from "react";
import { useAdminUsers } from "../api/useAdminUsers";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useDebounce } from "@/hooks/useDebounce";
import { Pagination } from "@/components/shared/Pagination";
import { formatDateTime } from "@/lib/utils";

export function AdminUserListTab() {
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const debouncedQuery = useDebounce(searchQuery);

  const { data, isLoading } = useAdminUsers({
    q: debouncedQuery || undefined,
    page,
    limit: 10,
  });

  const users = data?.data?.users || [];
  const pagination = data?.data?.pagination;
  const startEntry = pagination
    ? (pagination.page - 1) * pagination.limit + 1
    : 0;
  const endEntry = pagination
    ? Math.min(pagination.page * pagination.limit, pagination.total)
    : 0;

  return (
    <div className="space-y-6">
      <h2 className="text-md font-bold text-foreground">User</h2>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search user"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setPage(1);
          }}
          className="pl-10 rounded-full"
        />
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : users.length === 0 ? (
        <EmptyState
          title="No users found"
          description="No users match your search."
        />
      ) : (
        <div className="rounded-xl border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left p-3 font-semibold text-foreground w-12">
                  No
                </th>
                <th className="text-left p-3 font-semibold text-foreground">
                  Name
                </th>
                <th className="text-left p-3 font-semibold text-foreground">
                  Nomor Handphone
                </th>
                <th className="text-left p-3 font-semibold text-foreground">
                  Email
                </th>
                <th className="text-left p-3 font-semibold text-foreground">
                  Created at
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((user, idx) => (
                <tr
                  key={user.id}
                  className="hover:bg-muted/30 transition-colors"
                >
                  <td className="p-3 text-muted-foreground">
                    {startEntry + idx}
                  </td>
                  <td className="p-3 font-medium text-foreground">
                    {user.name}
                  </td>
                  <td className="p-3 text-foreground">{user.phone || "-"}</td>
                  <td className="p-3 text-foreground">{user.email}</td>
                  <td className="p-3 text-foreground">
                    {formatDateTime(user.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Table Footer */}
          {pagination && (
            <div className="flex items-center justify-between p-3 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Showing {startEntry} to {endEntry} of {pagination.total} entries
              </p>
              <Pagination pagination={pagination} onPageChange={setPage} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
