import { prisma } from "@/lib/prisma";
import type { BookFilters, CreateBookInput, UpdateBookInput } from "@/types/book";

type AccessContext = {
  userId: string;
  role: "USER" | "ADMIN";
};

export async function getBooks(
  filters: BookFilters = {},
  access?: AccessContext
) {
  const { query, status } = filters;

  return prisma.book.findMany({
    where: {
      ...(access && access.role !== "ADMIN"
        ? {
            userId: access.userId,
          }
        : {}),

      ...(status && status !== "ALL"
        ? {
            status,
          }
        : {}),

      ...(query
        ? {
            OR: [
              {
                title: {
                  contains: query,
                  mode: "insensitive",
                },
              },
              {
                author: {
                  contains: query,
                  mode: "insensitive",
                },
              },
              {
                genre: {
                  contains: query,
                  mode: "insensitive",
                },
              },
            ],
          }
        : {}),
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getBookById(id: string, access?: AccessContext) {
  return prisma.book.findFirst({
    where: {
      id,
      ...(access && access.role !== "ADMIN"
        ? {
            userId: access.userId,
          }
        : {}),
    },
    include: {
      notes: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });
}

export async function createBook(input: CreateBookInput, userId: string) {
  return prisma.book.create({
    data: {
      title: input.title,
      author: input.author,
      publishedYear: input.publishedYear ?? null,
      isbn: input.isbn ?? null,
      description: input.description ?? null,
      coverUrl: input.coverUrl || null,
      genre: input.genre ?? null,
      totalPages: input.totalPages ?? null,
      currentPage: input.currentPage ?? 0,
      status: input.status,
      rating: input.rating ?? null,
      userId,
    },
  });
}

export async function updateBook(
  id: string,
  input: UpdateBookInput,
  access: AccessContext
) {
  return prisma.book.update({
    where: {
      id,
      ...(access.role !== "ADMIN"
        ? {
            userId: access.userId,
          }
        : {}),
    },
    data: {
      ...input,
      coverUrl: input.coverUrl === "" ? null : input.coverUrl,
    },
  });
}

export async function deleteBook(id: string, access: AccessContext) {
  return prisma.book.delete({
    where: {
      id,
      ...(access.role !== "ADMIN"
        ? {
            userId: access.userId,
          }
        : {}),
    },
  });
}