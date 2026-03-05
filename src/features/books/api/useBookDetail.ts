import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import type { Author, Category } from "../types";
import type { Review } from "@/features/reviews/types";

export interface BookDetail {
  id: number;
  title: string;
  description: string;
  isbn: string;
  publishedYear: number;
  coverImage: string;
  rating: number;
  reviewCount: number;
  totalCopies: number;
  availableCopies: number;
  borrowCount: number;
  author: Author;
  category: Category;
  reviews: Review[];
}

interface BookDetailResponse {
  success: boolean;
  message: string;
  data: BookDetail;
}

export function useBookDetail(bookId: number) {
  return useQuery({
    queryKey: ["bookDetail", bookId],
    queryFn: async () => {
      const response = await api.get<BookDetailResponse>(`/books/${bookId}`);
      return response.data;
    },
    enabled: !!bookId,
  });
}
