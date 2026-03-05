import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import type { AdminBooksResponse } from "../types";

interface Params {
  status?: string;
  q?: string;
  page?: number;
  limit?: number;
}

export function useAdminBooks({
  status,
  q,
  page = 1,
  limit = 20,
}: Params = {}) {
  return useQuery({
    queryKey: ["adminBooks", { status, q, page, limit }],
    queryFn: async () => {
      const response = await api.get<AdminBooksResponse>("/admin/books", {
        params: { status, q, page, limit },
      });
      return response.data;
    },
    placeholderData: (prev) => prev,
  });
}
