import { useInfiniteQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import type { BookReviewsResponse } from "../types";

export function useBookReviews(bookId: number) {
  return useInfiniteQuery({
    queryKey: ["bookReviews", bookId],
    queryFn: async ({ pageParam = 1 }) => {
      const response = await api.get<BookReviewsResponse>(
        `/reviews/book/${bookId}`,
        {
          params: { page: pageParam, limit: 6 },
        },
      );
      return response.data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.data.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    enabled: !!bookId,
  });
}
