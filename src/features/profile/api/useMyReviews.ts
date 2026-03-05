import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import type { MyReviewsResponse } from "../types";

interface UseMyReviewsParams {
  q?: string;
  page?: number;
  limit?: number;
}

export function useMyReviews({
  q,
  page = 1,
  limit = 10,
}: UseMyReviewsParams = {}) {
  return useQuery({
    queryKey: ["myReviews", { q, page, limit }],
    queryFn: async () => {
      const response = await api.get<MyReviewsResponse>("/me/reviews", {
        params: { q, page, limit },
      });
      return response.data;
    },
    placeholderData: (prev) => prev,
  });
}
