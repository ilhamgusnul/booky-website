import { useQuery, keepPreviousData } from "@tanstack/react-query";
import api from "@/lib/axios";
import type { BookListResponse, BookListParams } from "../types";

export function useBooks(params: BookListParams) {
  return useQuery({
    queryKey: ["books", params],
    queryFn: async () => {
      const response = await api.get<BookListResponse>("/books", { params });
      return response.data;
    },
    placeholderData: keepPreviousData,
  });
}
