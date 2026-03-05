import { useQuery, keepPreviousData } from "@tanstack/react-query";
import api from "@/lib/axios";
import type { BooksByAuthorResponse } from "../types";

export function useBooksByAuthor(
  authorId: number,
  page: number = 1,
  limit: number = 12,
) {
  return useQuery({
    queryKey: ["booksByAuthor", authorId, page, limit],
    queryFn: async () => {
      const response = await api.get<BooksByAuthorResponse>(
        `/authors/${authorId}/books`,
        {
          params: { page, limit },
        },
      );
      return response.data;
    },
    enabled: !!authorId,
    placeholderData: keepPreviousData,
  });
}
