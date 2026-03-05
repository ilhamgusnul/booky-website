import type { Pagination } from "@/features/books/types";

export interface ReviewUser {
  id: number;
  name: string;
}

export interface Review {
  id: number;
  star: number;
  comment: string;
  createdAt?: string;
  user: ReviewUser;
}

export interface BookReviewsResponse {
  success: boolean;
  message: string;
  data: {
    reviews: Review[];
    pagination: Pagination;
  };
}

export interface CreateReviewRequest {
  bookId: number;
  star: number;
  comment: string;
}
