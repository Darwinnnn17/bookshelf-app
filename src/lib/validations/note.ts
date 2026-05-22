import { z } from "zod";

export const createNoteSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "Catatan tidak boleh kosong")
    .max(3000, "Catatan maksimal 3000 karakter"),

  bookId: z.string().min(1, "Book ID wajib diisi"),
});

export const updateNoteSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "Catatan tidak boleh kosong")
    .max(3000, "Catatan maksimal 3000 karakter"),
});

export type CreateNoteSchema = z.infer<typeof createNoteSchema>;
export type UpdateNoteSchema = z.infer<typeof updateNoteSchema>;