import { useInfiniteQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import type { BookListResponse, BookListParams } from "../types";

type InfiniteParams = Omit<BookListParams, "page">;

export function useBooksInfinite(params: InfiniteParams) {
  return useInfiniteQuery({
    queryKey: ["books-infinite", params],
    queryFn: async ({ pageParam = 1 }) => {
      const response = await api.get<BookListResponse>("/books", {
        params: { ...params, page: pageParam, limit: params.limit ?? 8 },
      });
      return response.data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.data.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
  });
}
