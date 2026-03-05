import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import type { MyLoansResponse } from "../types";

interface UseMyLoansParams {
  status?: string;
  page?: number;
  limit?: number;
}

export function useMyLoans({
  status,
  page = 1,
  limit = 10,
}: UseMyLoansParams = {}) {
  return useQuery({
    queryKey: ["myLoans", { status, page, limit }],
    queryFn: async () => {
      const response = await api.get<MyLoansResponse>("/me/loans", {
        params: { status, page, limit },
      });
      return response.data;
    },
    placeholderData: (prev) => prev,
  });
}
