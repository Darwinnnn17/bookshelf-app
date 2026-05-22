import { z } from "zod";

const currentYear = new Date().getFullYear();

export const bookStatusSchema = z.enum([
  "WANT_TO_READ",
  "READING",
  "COMPLETED",
  "DROPPED",
]);

const bookBaseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Judul buku wajib diisi")
    .max(150, "Judul buku maksimal 150 karakter"),

  author: z
    .string()
    .trim()
    .min(1, "Nama penulis wajib diisi")
    .max(120, "Nama penulis maksimal 120 karakter"),

  publishedYear: z
    .number()
    .int("Tahun harus berupa angka bulat")
    .min(1000, "Tahun tidak valid")
    .max(currentYear, "Tahun tidak boleh melebihi tahun sekarang")
    .nullable()
    .optional(),

  isbn: z
    .string()
    .trim()
    .max(30, "ISBN maksimal 30 karakter")
    .nullable()
    .optional(),

  description: z
    .string()
    .trim()
    .max(2000, "Deskripsi maksimal 2000 karakter")
    .nullable()
    .optional(),

  coverUrl: z
    .union([
      z.string().trim().url("URL cover tidak valid"),
      z.literal(""),
      z.null(),
    ])
    .optional(),

  genre: z
    .string()
    .trim()
    .max(80, "Genre maksimal 80 karakter")
    .nullable()
    .optional(),

  totalPages: z
    .number()
    .int("Total halaman harus berupa angka bulat")
    .positive("Total halaman harus lebih dari 0")
    .nullable()
    .optional(),

  currentPage: z
    .number()
    .int("Halaman saat ini harus berupa angka bulat")
    .min(0, "Halaman saat ini tidak boleh negatif")
    .default(0),

  status: bookStatusSchema.default("WANT_TO_READ"),

  rating: z
    .number()
    .int("Rating harus berupa angka bulat")
    .min(1, "Rating minimal 1")
    .max(5, "Rating maksimal 5")
    .nullable()
    .optional(),
});

function validateCurrentPage(data: {
  currentPage?: number;
  totalPages?: number | null;
}) {
  if (!data.totalPages) return true;
  return (data.currentPage ?? 0) <= data.totalPages;
}

export const createBookSchema = bookBaseSchema.refine(validateCurrentPage, {
  message: "Halaman saat ini tidak boleh melebihi total halaman",
  path: ["currentPage"],
});

export const updateBookSchema = bookBaseSchema.partial().refine(
  validateCurrentPage,
  {
    message: "Halaman saat ini tidak boleh melebihi total halaman",
    path: ["currentPage"],
  }
);

export type CreateBookSchema = z.infer<typeof createBookSchema>;
export type UpdateBookSchema = z.infer<typeof updateBookSchema>;