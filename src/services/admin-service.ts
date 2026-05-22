import { prisma } from "@/lib/prisma";

export async function getAdminOverview() {
  const [
    totalUsers,
    totalBooks,
    totalNotes,
    totalAdmins,
    latestUsers,
    latestBooks,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.book.count(),
    prisma.note.count(),

    prisma.user.count({
      where: {
        role: "ADMIN",
      },
    }),

    prisma.user.findMany({
      take: 5,
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    }),

    prisma.book.findMany({
      take: 5,
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        title: true,
        author: true,
        status: true,
        createdAt: true,
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    }),
  ]);

  return {
    totalUsers,
    totalBooks,
    totalNotes,
    totalAdmins,
    latestUsers,
    latestBooks,
  };
}

export async function getAllUsers() {
  return prisma.user.findMany({
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
      _count: {
        select: {
          books: true,
        },
      },
    },
  });
}

export async function getAllBooksForAdmin() {
  return prisma.book.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
      _count: {
        select: {
          notes: true,
        },
      },
    },
  });
}