export interface BorrowFromCartRequest {
  itemIds: number[];
  days: number;
  borrowDate: string;
}

export interface BorrowResponse {
  success: boolean;
  message: string;
  data?: unknown;
}
