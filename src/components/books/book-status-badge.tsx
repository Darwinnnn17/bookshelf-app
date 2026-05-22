import type { BookStatus } from "@/types/book";
import { BOOK_STATUS_LABEL } from "@/lib/constants";

type BookStatusBadgeProps = {
  status: BookStatus;
};

const statusClassName: Record<BookStatus, string> = {
  WANT_TO_READ: "bg-slate-100 text-slate-700",
  READING: "bg-blue-100 text-blue-700",
  COMPLETED: "bg-emerald-100 text-emerald-700",
  DROPPED: "bg-red-100 text-red-700",
};

export function BookStatusBadge({ status }: BookStatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusClassName[status]}`}
    >
      {BOOK_STATUS_LABEL[status]}
    </span>
  );
}