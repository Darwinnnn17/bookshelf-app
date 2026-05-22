export type ApiResponse<T> = {
  data?: T;
  message?: string;
  errors?: Record<string, string[] | undefined>;
};

export type PaginatedResponse<T> = {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};