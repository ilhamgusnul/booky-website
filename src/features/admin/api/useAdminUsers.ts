import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import type { AdminUsersResponse } from "../types";

interface Params {
  q?: string;
  page?: number;
  limit?: number;
}

export function useAdminUsers({ q, page = 1, limit = 10 }: Params = {}) {
  return useQuery({
    queryKey: ["adminUsers", { q, page, limit }],
    queryFn: async () => {
      const response = await api.get<AdminUsersResponse>("/admin/users", {
        params: { q, page, limit },
      });
      return response.data;
    },
    placeholderData: (prev) => prev,
  });
}
