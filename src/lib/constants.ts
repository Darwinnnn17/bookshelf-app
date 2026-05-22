import type { BookStatus } from "@/types/book";

export const APP_NAME = "Bookshelf App";

export const BOOK_STATUS_OPTIONS: {
  value: BookStatus;
  label: string;
  description: string;
}[] = [
  {
    value: "WANT_TO_READ",
    label: "Ingin Dibaca",
    description: "Buku yang ingin kamu baca nanti.",
  },
  {
    value: "READING",
    label: "Sedang Dibaca",
    description: "Buku yang sedang kamu baca saat ini.",
  },
  {
    value: "COMPLETED",
    label: "Selesai Dibaca",
    description: "Buku yang sudah selesai kamu baca.",
  },
  {
    value: "DROPPED",
    label: "Berhenti Dibaca",
    description: "Buku yang kamu hentikan untuk sementara atau permanen.",
  },
];

export const BOOK_STATUS_LABEL: Record<BookStatus, string> = {
  WANT_TO_READ: "Ingin Dibaca",
  READING: "Sedang Dibaca",
  COMPLETED: "Selesai Dibaca",
  DROPPED: "Berhenti Dibaca",
};