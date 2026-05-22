"use client";

import { useCallback, useEffect, useState } from "react";

import { BookFilter } from "@/components/books/book-filter";
import { BookForm } from "@/components/books/book-form";
import { BookList } from "@/components/books/book-list";
import type { Book, BookStatus } from "@/types/book";

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [query, setQuery] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [status, setStatus] = useState<BookStatus | "ALL">("ALL");
  const [isLoading, setIsLoading] = useState(true);

  const buildBooksUrl = useCallback(() => {
    const params = new URLSearchParams();

    if (searchQuery) {
      params.set("query", searchQuery);
    }

    if (status !== "ALL") {
      params.set("status", status);
    }

    const queryString = params.toString();

    return queryString ? `/api/books?${queryString}` : "/api/books";
  }, [searchQuery, status]);

  const loadBooks = useCallback(async () => {
    const response = await fetch(buildBooksUrl());

    if (!response.ok) {
      throw new Error("Gagal mengambil data buku");
    }

    const result = await response.json();

    setBooks(result.data ?? []);
  }, [buildBooksUrl]);

  useEffect(() => {
    let isActive = true;

    async function run() {
      try {
        setIsLoading(true);

        const response = await fetch(buildBooksUrl());

        if (!response.ok) {
          throw new Error("Gagal mengambil data buku");
        }

        const result = await response.json();

        if (isActive) {
          setBooks(result.data ?? []);
        }
      } catch (error) {
        console.error("[FETCH_BOOKS]", error);

        if (isActive) {
          alert("Gagal mengambil data buku");
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    run();

    return () => {
      isActive = false;
    };
  }, [buildBooksUrl]);

  async function refreshBooks() {
    try {
      setIsLoading(true);
      await loadBooks();
    } catch (error) {
      console.error("[REFRESH_BOOKS]", error);
      alert("Gagal mengambil data buku");
    } finally {
      setIsLoading(false);
    }
  }

  function handleSearch() {
    setSearchQuery(query.trim());
  }

  async function handleStatusChange(id: string, nextStatus: BookStatus) {
    try {
      const response = await fetch(`/api/books/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: nextStatus,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal mengubah status buku");
      }

      await refreshBooks();
    } catch (error) {
      console.error("[UPDATE_BOOK_STATUS]", error);
      alert("Gagal mengubah status buku");
    }
  }

  async function handleDelete(id: string) {
    const confirmed = confirm("Yakin ingin menghapus buku ini?");

    if (!confirmed) return;

    try {
      const response = await fetch(`/api/books/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Gagal menghapus buku");
      }

      await refreshBooks();
    } catch (error) {
      console.error("[DELETE_BOOK]", error);
      alert("Gagal menghapus buku");
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-600">Books</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              Daftar Buku
            </h1>
            <p className="mt-2 text-slate-600">
              Tambah, cari, filter, ubah status, dan hapus buku dari database.
            </p>
          </div>

          <BookFilter
            query={query}
            status={status}
            onQueryChange={setQuery}
            onStatusChange={setStatus}
            onSearch={handleSearch}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
          <BookForm onCreated={refreshBooks} />

          <section>
            <BookList
              books={books}
              isLoading={isLoading}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          </section>
        </div>
      </section>
    </main>
  );
}