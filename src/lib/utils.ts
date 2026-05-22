import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export function calculateReadingProgress(
  currentPage?: number | null,
  totalPages?: number | null
) {
  if (!currentPage || !totalPages || totalPages <= 0) {
    return 0;
  }

  return Math.min(Math.round((currentPage / totalPages) * 100), 100);
}

export function getInitials(name?: string | null) {
  if (!name) return "U";

  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}