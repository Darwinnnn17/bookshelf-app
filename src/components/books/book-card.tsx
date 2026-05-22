import Link from "next/link";
import { BookOpen, Pencil, Trash2 } from "lucide-react";

import { BOOK_STATUS_OPTIONS } from "@/lib/constants";
import type { Book, BookStatus } from "@/types/book";
import { BookStatusBadge } from "./book-status-badge";
import { ReadingProgress } from "./reading-progress";

type BookCardProps = {
  book: Book;
  onStatusChange: (id: string, status: BookStatus) => void;
  onDelete: (id: string) => void;
};

export function BookCard({ book, onStatusChange, onDelete }: BookCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:bg-blue-50/30">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex min-w-0 flex-1 gap-4">
          <BookCover title={book.title} coverUrl={book.coverUrl} />

          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Link
                href={`/books/${book.id}`}
                className="text-lg font-semibold text-slate-900 hover:text-blue-600"
              >
                {book.title}
              </Link>

              <BookStatusBadge status={book.status} />
            </div>

            <p className="text-sm text-slate-500">
              {book.author}
              {book.publishedYear ? ` • ${book.publishedYear}` : ""}
              {book.genre ? ` • ${book.genre}` : ""}
            </p>

            <div className="mt-4 max-w-md">
              <ReadingProgress
                currentPage={book.currentPage}
                totalPages={book.totalPages}
              />
            </div>

            {book.rating ? (
              <p className="mt-3 text-sm text-slate-600">
                Rating:{" "}
                <span className="text-amber-500">
                  {"★".repeat(book.rating)}
                </span>
              </p>
            ) : null}

            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href={`/books/${book.id}`}
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Detail
              </Link>

              <Link
                href={`/books/${book.id}/edit`}
                className="inline-flex items-center gap-1 rounded-lg border border-blue-100 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-50"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </Link>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={book.status}
            onChange={(event) =>
              onStatusChange(book.id, event.target.value as BookStatus)
            }
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
          >
            {BOOK_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => onDelete(book.id)}
            className="rounded-xl border border-red-100 p-2 text-red-600 hover:bg-red-50"
            aria-label="Hapus buku"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

function BookCover({
  title,
  coverUrl,
}: {
  title: string;
  coverUrl: string | null;
}) {
  if (!coverUrl) {
    return (
      <div className="flex h-24 w-16 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
        <BookOpen className="h-6 w-6" />
      </div>
    );
  }

  return (
    <img
      src={coverUrl}
      alt={`Cover buku ${title}`}
      className="h-24 w-16 shrink-0 rounded-xl object-cover shadow-sm"
    />
  );
}