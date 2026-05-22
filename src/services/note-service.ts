import { prisma } from "@/lib/prisma";
import type { CreateNoteInput, UpdateNoteInput } from "@/types/note";

export async function getNotesByBookId(bookId: string) {
  return prisma.note.findMany({
    where: {
      bookId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function createNote(input: CreateNoteInput) {
  return prisma.note.create({
    data: {
      content: input.content,
      bookId: input.bookId,
    },
  });
}

export async function updateNote(id: string, input: UpdateNoteInput) {
  return prisma.note.update({
    where: {
      id,
    },
    data: {
      content: input.content,
    },
  });
}

export async function deleteNote(id: string) {
  return prisma.note.delete({
    where: {
      id,
    },
  });
}