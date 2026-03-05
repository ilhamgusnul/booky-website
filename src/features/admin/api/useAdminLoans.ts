import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import type { AdminLoansResponse } from "../types";

interface Params {
  status?: string;
  q?: string;
  page?: number;
  limit?: number;
}

export function useAdminLoans({
  status,
  q,
  page = 1,
  limit = 10,
}: Params = {}) {
  return useQuery({
    queryKey: ["adminLoans", { status, q, page, limit }],
    queryFn: async () => {
      const response = await api.get<AdminLoansResponse>("/admin/loans", {
        params: { status, q, page, limit },
      });
      return response.data;
    },
    placeholderData: (prev) => prev,
  });
}
