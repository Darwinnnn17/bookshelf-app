import { prisma } from "@/lib/prisma";

export async function getReadingStats() {
  const [total, reading, completed, wantToRead, dropped] = await Promise.all([
    prisma.book.count(),
    prisma.book.count({
      where: {
        status: "READING",
      },
    }),
    prisma.book.count({
      where: {
        status: "COMPLETED",
      },
    }),
    prisma.book.count({
      where: {
        status: "WANT_TO_READ",
      },
    }),
    prisma.book.count({
      where: {
        status: "DROPPED",
      },
    }),
  ]);

  return {
    total,
    reading,
    completed,
    wantToRead,
    dropped,
  };
}