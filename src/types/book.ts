export type BookStatus = "WANT_TO_READ" | "READING" | "COMPLETED" | "DROPPED";

export type Book = {
  id: string;
  title: string;
  author: string;
  publishedYear: number | null;
  isbn: string | null;
  description: string | null;
  coverUrl: string | null;
  genre: string | null;
  totalPages: number | null;
  currentPage: number;
  status: BookStatus;
  rating: number | null;
  userId: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CreateBookInput = {
  title: string;
  author: string;
  publishedYear?: number | null;
  isbn?: string | null;
  description?: string | null;
  coverUrl?: string | null;
  genre?: string | null;
  totalPages?: number | null;
  currentPage?: number;
  status: BookStatus;
  rating?: number | null;
};

export type UpdateBookInput = Partial<CreateBookInput>;

export type BookFilters = {
  query?: string;
  status?: BookStatus | "ALL";
};

import type { Note } from "./note";

export type BookWithNotes = Book & {
  notes: Note[];
};