import { Loader2 } from "lucide-react";

import type { Book, BookStatus } from "@/types/book";
import { BookCard } from "./book-card";

type BookListProps = {
  books: Book[];
  isLoading: boolean;
  onStatusChange: (id: string, status: BookStatus) => void;
  onDelete: (id: string) => void;
};

export function BookList({
  books,
  isLoading,
  onStatusChange,
  onDelete,
}: BookListProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center rounded-2xl border border-dashed bg-white py-16 text-slate-500">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Memuat buku...
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed bg-white py-16 text-center text-sm text-slate-500">
        Belum ada buku. Tambahkan buku pertamamu.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}