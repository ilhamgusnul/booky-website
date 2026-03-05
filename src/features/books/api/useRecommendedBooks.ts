import { useInfiniteQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import type {
  RecommendedBooksResponse,
  RecommendedBooksParams,
} from "../types";

export function useRecommendedBooks(
  params?: Omit<RecommendedBooksParams, "page">,
) {
  return useInfiniteQuery({
    queryKey: ["recommendedBooks", params],
    queryFn: async ({ pageParam = 1 }) => {
      const response = await api.get<RecommendedBooksResponse>(
        "/books/recommend",
        {
          params: { ...params, page: pageParam, limit: 10 },
        },
      );
      return response.data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.data.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
  });
}
