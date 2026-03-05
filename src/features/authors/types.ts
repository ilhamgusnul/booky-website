import type { Book, Pagination } from "@/features/books/types";

export interface Author {
  id: number;
  name: string;
  bio?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PopularAuthor {
  id: number;
  name: string;
  bio?: string;
  bookCount: number;
  accumulatedScore: number;
}

export interface PopularAuthorsResponse {
  success: boolean;
  message: string;
  data: {
    authors: PopularAuthor[];
  };
}

export interface BooksByAuthorResponse {
  success: boolean;
  message: string;
  data: {
    author: Author;
    bookCount: number;
    books: Book[];
    pagination: Pagination;
  };
}
