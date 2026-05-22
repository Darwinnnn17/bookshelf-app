import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { createBook, getBooks } from "@/services/book-service";
import { createBookSchema } from "@/lib/validations/book";
import type { BookStatus } from "@/types/book";

export async function GET(request: Request) {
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

    const { searchParams } = new URL(request.url);

    const query = searchParams.get("query") ?? undefined;
    const statusParam = searchParams.get("status");

    const status =
      statusParam === "WANT_TO_READ" ||
      statusParam === "READING" ||
      statusParam === "COMPLETED" ||
      statusParam === "DROPPED" ||
      statusParam === "ALL"
        ? (statusParam as BookStatus | "ALL")
        : undefined;

    const books = await getBooks(
      {
        query,
        status,
      },
      {
        userId: session.user.id,
        role: session.user.role,
      }
    );

    return NextResponse.json({
      data: books,
    });
  } catch (error) {
    console.error("[BOOKS_GET]", error);

    return NextResponse.json(
      {
        message: "Gagal mengambil data buku",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(request: Request) {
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

    const body = await request.json();

    const parsed = createBookSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Data buku tidak valid",
          errors: parsed.error.flatten().fieldErrors,
        },
        {
          status: 400,
        }
      );
    }

    const book = await createBook(parsed.data, session.user.id);

    return NextResponse.json(
      {
        data: book,
        message: "Buku berhasil ditambahkan",
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("[BOOKS_POST]", error);

    return NextResponse.json(
      {
        message: "Gagal menambahkan buku",
      },
      {
        status: 500,
      }
    );
  }
}