// Generic API response wrapper
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

// Paginated response from API
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
  };
}

// Generic error response
export interface ApiError {
  response?: {
    data?: {
      message?: string;
    };
  };
}
