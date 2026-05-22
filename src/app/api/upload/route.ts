import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      message:
        "Fitur upload belum diaktifkan. Untuk sementara gunakan Cover URL.",
    },
    {
      status: 501,
    }
  );
}

export async function GET() {
  return NextResponse.json(
    {
      message:
        "Upload endpoint tersedia, tetapi fitur upload belum diaktifkan.",
    },
    {
      status: 200,
    }
  );
}