import { Search } from "lucide-react";

import type { BookStatus } from "@/types/book";
import { BOOK_STATUS_OPTIONS } from "@/lib/constants";

type BookFilterProps = {
  query: string;
  status: BookStatus | "ALL";
  onQueryChange: (query: string) => void;
  onStatusChange: (status: BookStatus | "ALL") => void;
  onSearch: () => void;
};

export function BookFilter({
  query,
  status,
  onQueryChange,
  onStatusChange,
  onSearch,
}: BookFilterProps) {
  return (
    <div className="flex flex-col gap-3 md:flex-row">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSearch();
        }}
        className="flex gap-2"
      >
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Cari judul, penulis, genre..."
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 md:w-64"
        />

        <button
          type="submit"
          className="rounded-xl bg-slate-900 px-3 text-white hover:bg-slate-800"
          aria-label="Cari buku"
        >
          <Search className="h-4 w-4" />
        </button>
      </form>

      <select
        value={status}
        onChange={(event) =>
          onStatusChange(event.target.value as BookStatus | "ALL")
        }
        className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
      >
        <option value="ALL">Semua Status</option>
        {BOOK_STATUS_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}