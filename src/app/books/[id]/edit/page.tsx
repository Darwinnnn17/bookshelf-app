import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { BookEditForm } from "@/components/books/book-edit-form";
import { getBookById } from "@/services/book-service";
import type { Book } from "@/types/book";

type BookEditPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function BookEditPage({ params }: BookEditPageProps) {
  const { id } = await params;
  const book = await getBookById(id);

  if (!book) {
    notFound();
  }

  const serializedBook: Book = {
    ...book,
    createdAt: book.createdAt.toISOString(),
    updatedAt: book.updatedAt.toISOString(),
    userId: book.userId ?? null,
  };

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-3xl">
        <Link
          href={`/books/${book.id}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke detail buku
        </Link>

        <div className="mt-6">
          <BookEditForm book={serializedBook} />
        </div>
      </section>
    </main>
  );
}