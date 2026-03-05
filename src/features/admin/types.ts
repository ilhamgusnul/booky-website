import type { Pagination } from "@/features/books/types";

export interface AdminLoanBook {
  id: number;
  title: string;
  coverImage: string;
}

export interface AdminLoanBorrower {
  id: number;
  name: string;
  email: string;
}

export interface AdminLoan {
  id: number;
  borrowedAt: string;
  dueAt: string;
  returnDate: string | null;
  durationDays: number;
  status: "BORROWED" | "LATE" | "RETURNED";
  book: AdminLoanBook;
  borrower: AdminLoanBorrower;
}

export interface AdminLoansResponse {
  success: boolean;
  message: string;
  data: {
    loans: AdminLoan[];
    pagination: Pagination;
  };
}

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
  createdAt: string;
}

export interface AdminUsersResponse {
  success: boolean;
  message: string;
  data: {
    users: AdminUser[];
    pagination: Pagination;
  };
}

export interface AdminBook {
  id: number;
  title: string;
  coverImage: string;
  rating: number;
  totalCopies: number;
  availableCopies: number;
  borrowCount: number;
  status: string;
  authorId: number;
  categoryId: number;
  author?: { id: number; name: string };
  category?: { id: number; name: string };
}

export interface AdminBooksResponse {
  success: boolean;
  message: string;
  data: {
    books: AdminBook[];
    pagination: Pagination;
  };
}
