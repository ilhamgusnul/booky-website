import type { Pagination } from "@/features/books/types";

export interface ProfileUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  profilePhoto?: string;
  role?: "USER" | "ADMIN";
}

export interface LoanStats {
  borrowed: number;
  late: number;
  returned: number;
  total: number;
}

export interface ProfileResponse {
  success: boolean;
  message: string;
  data: {
    profile: ProfileUser;
    loanStats: LoanStats;
    reviewsCount: number;
  };
}

export interface LoanBook {
  id: number;
  title: string;
  coverImage: string;
  category?: { id: number; name: string };
  author?: { id: number; name: string };
}

export interface Loan {
  id: number;
  book: LoanBook;
  borrowedAt: string;
  dueAt: string;
  duration?: number;
  status: "BORROWED" | "LATE" | "RETURNED";
}

export interface MyLoansResponse {
  success: boolean;
  message: string;
  data: {
    loans: Loan[];
    pagination: Pagination;
  };
}

export interface MyReviewBook {
  id: number;
  title: string;
  coverImage: string;
}

export interface MyReview {
  id: number;
  star: number;
  comment: string;
  createdAt: string;
  book: MyReviewBook;
}

export interface MyReviewsResponse {
  success: boolean;
  message: string;
  data: {
    reviews: MyReview[];
    pagination: Pagination;
  };
}
