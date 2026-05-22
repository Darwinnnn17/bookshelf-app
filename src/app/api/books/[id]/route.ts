import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { deleteBook, getBookById, updateBook } from "@/services/book-service";
import { updateBookSchema } from "@/lib/validations/book";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_request: Request, context: RouteContext) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const { id } = await context.params;

    const book = await getBookById(id, {
      userId: session.user.id,
      role: session.user.role,
    });

    if (!book) {
      return NextResponse.json(
        {
          message: "Buku tidak ditemukan",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      data: book,
    });
  } catch (error) {
    console.error("[BOOK_GET_BY_ID]", error);

    return NextResponse.json(
      {
        message: "Gagal mengambil detail buku",
      },
      {
        status: 500,
      }
    );
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const { id } = await context.params;
    const body = await request.json();

    const parsed = updateBookSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Data update buku tidak valid",
          errors: parsed.error.flatten().fieldErrors,
        },
        {
          status: 400,
        }
      );
    }

    const book = await updateBook(id, parsed.data, {
      userId: session.user.id,
      role: session.user.role,
    });

    return NextResponse.json({
      data: book,
      message: "Buku berhasil diperbarui",
    });
  } catch (error) {
    console.error("[BOOK_PATCH]", error);

    return NextResponse.json(
      {
        message: "Gagal memperbarui buku",
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const { id } = await context.params;

    await deleteBook(id, {
      userId: session.user.id,
      role: session.user.role,
    });

    return NextResponse.json({
      message: "Buku berhasil dihapus",
    });
  } catch (error) {
    console.error("[BOOK_DELETE]", error);

    return NextResponse.json(
      {
        message: "Gagal menghapus buku",
      },
      {
        status: 500,
      }
    );
  }
}