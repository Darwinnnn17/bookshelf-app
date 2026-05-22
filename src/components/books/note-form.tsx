"use client";

import { FormEvent, useState } from "react";
import { Loader2, Trash2 } from "lucide-react";

import { formatDate } from "@/lib/utils";
import type { Note } from "@/types/note";

type NoteFormProps = {
  bookId: string;
  initialNotes: Note[];
};

export function NoteForm({ bookId, initialNotes }: NoteFormProps) {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleCreateNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedContent = content.trim();

    if (!trimmedContent) return;

    try {
      setIsSubmitting(true);

      const response = await fetch(`/api/books/${bookId}/notes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: trimmedContent,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal menambahkan catatan");
      }

      const result = await response.json();

      setNotes((currentNotes) => [result.data, ...currentNotes]);
      setContent("");
    } catch (error) {
      console.error("[CREATE_NOTE]", error);
      alert("Gagal menambahkan catatan");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteNote(id: string) {
    const confirmed = confirm("Yakin ingin menghapus catatan ini?");

    if (!confirmed) return;

    try {
      const response = await fetch(`/api/notes/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Gagal menghapus catatan");
      }

      setNotes((currentNotes) =>
        currentNotes.filter((note) => note.id !== id)
      );
    } catch (error) {
      console.error("[DELETE_NOTE]", error);
      alert("Gagal menghapus catatan");
    }
  }

  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Catatan Buku</h2>
      <p className="mt-1 text-sm text-slate-500">
        Simpan insight, kutipan, ringkasan, atau review pribadi dari buku ini.
      </p>

      <form onSubmit={handleCreateNote} className="mt-5 space-y-3">
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Tulis catatan..."
          rows={4}
          className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
        />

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
            "Tambah Catatan"
          )}
        </button>
      </form>

      <div className="mt-6 space-y-3">
        {notes.length === 0 ? (
          <div className="rounded-xl border border-dashed py-10 text-center text-sm text-slate-500">
            Belum ada catatan untuk buku ini.
          </div>
        ) : (
          notes.map((note) => (
            <article
              key={note.id}
              className="rounded-xl border border-slate-200 p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="whitespace-pre-wrap text-sm leading-6 text-slate-700">
                    {note.content}
                  </p>
                  <p className="mt-3 text-xs text-slate-400">
                    {formatDate(note.createdAt)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleDeleteNote(note.id)}
                  className="rounded-lg border border-red-100 p-2 text-red-600 hover:bg-red-50"
                  aria-label="Hapus catatan"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}