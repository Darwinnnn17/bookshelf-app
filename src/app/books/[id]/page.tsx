import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { BookStatusBadge } from "@/components/books/book-status-badge";
import { NoteForm } from "@/components/books/note-form";
import { ReadingProgress } from "@/components/books/reading-progress";
import { getBookById } from "@/services/book-service";

type BookDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function BookDetailPage({ params }: BookDetailPageProps) {
  const { id } = await params;
  const book = await getBookById(id);

  if (!book) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/books"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke daftar buku
          </Link>

  <Link
    href={`/books/${book.id}/edit`}
    className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
  >
    Edit Buku
  </Link>
</div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
          <section className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <h1 className="text-3xl font-bold tracking-tight">
                {book.title}
              </h1>
              <BookStatusBadge status={book.status} />
            </div>

            <p className="text-slate-500">
              {book.author}
              {book.publishedYear ? ` • ${book.publishedYear}` : ""}
              {book.genre ? ` • ${book.genre}` : ""}
            </p>

            {book.description ? (
              <p className="mt-5 leading-7 text-slate-700">
                {book.description}
              </p>
            ) : (
              <p className="mt-5 text-sm text-slate-500">
                Belum ada deskripsi untuk buku ini.
              </p>
            )}

            <div className="mt-8">
              <h2 className="mb-3 text-lg font-semibold">
                Progress Membaca
              </h2>
              <ReadingProgress
                currentPage={book.currentPage}
                totalPages={book.totalPages}
              />
            </div>
          </section>

          <aside className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Informasi Buku</h2>

            <dl className="mt-5 space-y-4 text-sm">
              <InfoRow label="Penulis" value={book.author} />
              <InfoRow
                label="Tahun"
                value={book.publishedYear?.toString() ?? "-"}
              />
              <InfoRow label="Genre" value={book.genre ?? "-"} />
              <InfoRow label="ISBN" value={book.isbn ?? "-"} />
              <InfoRow
                label="Halaman"
                value={
                  book.totalPages
                    ? `${book.currentPage}/${book.totalPages}`
                    : "-"
                }
              />
              <InfoRow
                label="Rating"
                value={book.rating ? "★".repeat(book.rating) : "-"}
              />
            </dl>
          </aside>
        </div>

        <div className="mt-6">
          <NoteForm
                bookId={book.id}
                initialNotes={book.notes.map((note) => ({
                    ...note,
                    createdAt: note.createdAt.toISOString(),
                    updatedAt: note.updatedAt.toISOString(),
                }))}
                />
        </div>
      </section>
    </main>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className="mt-1 font-medium text-slate-900">{value}</dd>
    </div>
  );
}