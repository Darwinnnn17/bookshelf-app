"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import { BOOK_STATUS_OPTIONS } from "@/lib/constants";
import type { Book, BookStatus, UpdateBookInput } from "@/types/book";

type BookEditFormProps = {
  book: Book;
};

type BookEditFormState = {
  title: string;
  author: string;
  publishedYear: string;
  isbn: string;
  description: string;
  coverUrl: string;
  genre: string;
  totalPages: string;
  currentPage: string;
  status: BookStatus;
  rating: string;
};

export function BookEditForm({ book }: BookEditFormProps) {
  const router = useRouter();

  const [form, setForm] = useState<BookEditFormState>({
    title: book.title,
    author: book.author,
    publishedYear: book.publishedYear?.toString() ?? "",
    isbn: book.isbn ?? "",
    description: book.description ?? "",
    coverUrl: book.coverUrl ?? "",
    genre: book.genre ?? "",
    totalPages: book.totalPages?.toString() ?? "",
    currentPage: book.currentPage.toString(),
    status: book.status,
    rating: book.rating?.toString() ?? "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setIsSubmitting(true);

      const payload: UpdateBookInput = {
        title: form.title,
        author: form.author,
        publishedYear: form.publishedYear
          ? Number(form.publishedYear)
          : null,
        isbn: form.isbn || null,
        description: form.description || null,
        coverUrl: form.coverUrl || null,
        genre: form.genre || null,
        totalPages: form.totalPages ? Number(form.totalPages) : null,
        currentPage: form.currentPage ? Number(form.currentPage) : 0,
        status: form.status,
        rating: form.rating ? Number(form.rating) : null,
      };

      const response = await fetch(`/api/books/${book.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message ?? "Gagal memperbarui buku");
      }

      router.push(`/books/${book.id}`);
      router.refresh();
    } catch (error) {
      console.error("[UPDATE_BOOK]", error);
      alert(
        error instanceof Error
          ? error.message
          : "Gagal memperbarui data buku"
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function updateField<Key extends keyof BookEditFormState>(
    key: Key,
    value: BookEditFormState[Key]
  ) {
    setForm((currentForm) => ({
      ...currentForm,
      [key]: value,
    }));
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border bg-white p-6 shadow-sm"
    >
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Edit Buku</h1>
        <p className="mt-1 text-sm text-slate-500">
          Perbarui informasi buku yang sudah tersimpan di database.
        </p>
      </div>

      <div className="mt-6 space-y-5">
        <Input
          label="Judul"
          value={form.title}
          onChange={(value) => updateField("title", value)}
          required
        />

        <Input
          label="Penulis"
          value={form.author}
          onChange={(value) => updateField("author", value)}
          required
        />

        <div className="grid gap-4 md:grid-cols-2">
          <Input
            label="Tahun"
            type="number"
            value={form.publishedYear}
            onChange={(value) => updateField("publishedYear", value)}
          />

          <Input
            label="Genre"
            value={form.genre}
            onChange={(value) => updateField("genre", value)}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Input
            label="ISBN"
            value={form.isbn}
            onChange={(value) => updateField("isbn", value)}
          />

          <Input
            label="Cover URL"
            value={form.coverUrl}
            onChange={(value) => updateField("coverUrl", value)}
          />
        </div>

        <label className="space-y-1">
          <span className="text-sm font-medium">Deskripsi</span>
          <textarea
            value={form.description}
            onChange={(event) =>
              updateField("description", event.target.value)
            }
            rows={5}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            placeholder="Tulis deskripsi singkat buku..."
          />
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <Input
            label="Total Halaman"
            type="number"
            value={form.totalPages}
            onChange={(value) => updateField("totalPages", value)}
          />

          <Input
            label="Halaman Saat Ini"
            type="number"
            value={form.currentPage}
            onChange={(value) => updateField("currentPage", value)}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1">
            <span className="text-sm font-medium">Status</span>
            <select
              value={form.status}
              onChange={(event) =>
                updateField("status", event.target.value as BookStatus)
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              {BOOK_STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <Input
            label="Rating 1-5"
            type="number"
            value={form.rating}
            onChange={(value) => updateField("rating", value)}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => router.push(`/books/${book.id}`)}
          className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
        >
          Batal
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Menyimpan...
            </>
          ) : (
            "Simpan Perubahan"
          )}
        </button>
      </div>
    </form>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="space-y-1">
      <span className="text-sm font-medium">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
      />
    </label>
  );
}