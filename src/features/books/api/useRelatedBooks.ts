import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import type { RecommendedBooksResponse } from "../types";

export function useRelatedBooks(
  categoryId: number | undefined,
  excludeBookId?: number,
) {
  return useQuery({
    queryKey: ["relatedBooks", categoryId, excludeBookId],
    queryFn: async () => {
      const response = await api.get<RecommendedBooksResponse>(
        "/books/recommend",
        {
          params: { categoryId, limit: 5 },
        },
      );
      return response.data;
    },
    enabled: !!categoryId,
    select: (data) => ({
      ...data,
      data: {
        ...data.data,
        books: excludeBookId
          ? data.data.books.filter((b) => b.id !== excludeBookId)
          : data.data.books,
      },
    }),
  });
}
