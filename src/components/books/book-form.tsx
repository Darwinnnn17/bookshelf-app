"use client";

import { FormEvent, useState } from "react";
import { Loader2 } from "lucide-react";

import type { BookStatus, CreateBookInput } from "@/types/book";
import { BOOK_STATUS_OPTIONS } from "@/lib/constants";

type BookFormState = {
  title: string;
  author: string;
  publishedYear: string;
  coverUrl: string;
  genre: string;
  totalPages: string;
  currentPage: string;
  status: BookStatus;
  rating: string;
};

type BookFormProps = {
  onCreated: () => void;
};

const initialForm: BookFormState = {
  title: "",
  author: "",
  publishedYear: "",
  coverUrl: "",
  genre: "",
  totalPages: "",
  currentPage: "0",
  status: "WANT_TO_READ",
  rating: "",
};

export function BookForm({ onCreated }: BookFormProps) {
  const [form, setForm] = useState<BookFormState>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);

    const payload: CreateBookInput = {
      title: form.title,
      author: form.author,
      publishedYear: form.publishedYear ? Number(form.publishedYear) : null,
      coverUrl: form.coverUrl || null,
      genre: form.genre || null,
      totalPages: form.totalPages ? Number(form.totalPages) : null,
      currentPage: form.currentPage ? Number(form.currentPage) : 0,
      status: form.status,
      rating: form.rating ? Number(form.rating) : null,
    };

    const response = await fetch("/api/books", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    setIsSubmitting(false);

    if (!response.ok) {
      const error = await response.json();
      alert(error.message ?? "Gagal menambahkan buku");
      return;
    }

    setForm(initialForm);
    onCreated();
  }

  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Tambah Buku Baru</h2>
      <p className="mt-1 text-sm text-slate-500">
        Simpan buku ke database PostgreSQL.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Input
          label="Judul"
          value={form.title}
          onChange={(value) => setForm({ ...form, title: value })}
          required
        />

        <Input
          label="Penulis"
          value={form.author}
          onChange={(value) => setForm({ ...form, author: value })}
          required
        />

        <Input
          label="Cover URL"
          value={form.coverUrl}
          onChange={(value) => setForm({ ...form, coverUrl: value })}
          placeholder="https://example.com/cover.jpg"
        />

        <div className="grid gap-4 md:grid-cols-2">
          <Input
            label="Tahun"
            type="number"
            value={form.publishedYear}
            onChange={(value) => setForm({ ...form, publishedYear: value })}
          />

          <Input
            label="Genre"
            value={form.genre}
            onChange={(value) => setForm({ ...form, genre: value })}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Input
            label="Total Halaman"
            type="number"
            value={form.totalPages}
            onChange={(value) => setForm({ ...form, totalPages: value })}
          />

          <Input
            label="Halaman Saat Ini"
            type="number"
            value={form.currentPage}
            onChange={(value) => setForm({ ...form, currentPage: value })}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1">
            <span className="text-sm font-medium">Status</span>
            <select
              value={form.status}
              onChange={(event) =>
                setForm({
                  ...form,
                  status: event.target.value as BookStatus,
                })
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
            onChange={(value) => setForm({ ...form, rating: value })}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Menyimpan...
            </>
          ) : (
            "Simpan Buku"
          )}
        </button>
      </form>
    </section>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="space-y-1">
      <span className="text-sm font-medium">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
      />
    </label>
  );
}