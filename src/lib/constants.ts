// Borrow durations (in days)
export const BORROW_DURATIONS = [3, 5, 10] as const;
export type BorrowDuration = (typeof BORROW_DURATIONS)[number];

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const RECOMMENDATION_LIMIT = 10;
export const REVIEW_LIMIT = 6;
export const RELATED_BOOKS_LIMIT = 5;
export const POPULAR_AUTHORS_LIMIT = 4;
export const LOAN_PAGE_SIZE = 3;

// Loan statuses
export const LOAN_STATUSES = ["all", "active", "returned", "overdue"] as const;
export type LoanStatus = (typeof LOAN_STATUSES)[number];

// Admin tabs
export const ADMIN_TABS = ["borrowed", "users", "books"] as const;
export type AdminTab = (typeof ADMIN_TABS)[number];

// Profile tabs
export const PROFILE_TABS = ["profile", "borrowed", "reviews"] as const;
export type ProfileTab = (typeof PROFILE_TABS)[number];
