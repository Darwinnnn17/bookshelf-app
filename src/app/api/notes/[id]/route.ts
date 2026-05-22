import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { deleteNote, updateNote } from "@/services/note-service";
import { updateNoteSchema } from "@/lib/validations/note";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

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

    const parsed = updateNoteSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Data catatan tidak valid",
          errors: parsed.error.flatten().fieldErrors,
        },
        {
          status: 400,
        }
      );
    }

    const note = await updateNote(id, parsed.data);

    return NextResponse.json({
      data: note,
      message: "Catatan berhasil diperbarui",
    });
  } catch (error) {
    console.error("[NOTE_PATCH]", error);

    return NextResponse.json(
      {
        message: "Gagal memperbarui catatan",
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

    await deleteNote(id);

    return NextResponse.json({
      message: "Catatan berhasil dihapus",
    });
  } catch (error) {
    console.error("[NOTE_DELETE]", error);

    return NextResponse.json(
      {
        message: "Gagal menghapus catatan",
      },
      {
        status: 500,
      }
    );
  }
}