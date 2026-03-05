export const QUERY_KEYS = {
  // Books
  books: ["books"] as const,
  bookDetail: (id: number) => ["books", id] as const,
  recommendedBooks: ["books", "recommended"] as const,
  relatedBooks: (categoryId: number) =>
    ["books", "related", categoryId] as const,

  // Authors
  authors: ["authors"] as const,
  popularAuthors: ["authors", "popular"] as const,
  booksByAuthor: (authorId: number) => ["authors", authorId, "books"] as const,

  // Categories
  categories: ["categories"] as const,

  // Reviews
  bookReviews: (bookId: number) => ["reviews", "book", bookId] as const,
  myReviews: ["reviews", "my"] as const,

  // Loans
  myLoans: ["loans", "my"] as const,

  // Cart
  cart: ["cart"] as const,
  checkoutPayload: ["cart", "checkout"] as const,

  // Profile
  myProfile: ["me"] as const,

  // Admin
  adminLoans: ["admin", "loans"] as const,
  adminUsers: ["admin", "users"] as const,
  adminBooks: ["admin", "books"] as const,
} as const;
