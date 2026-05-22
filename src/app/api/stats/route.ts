import { NextResponse } from "next/server";

import { getReadingStats } from "@/services/stats-service";

export async function GET() {
  try {
    const stats = await getReadingStats();

    return NextResponse.json({
      data: stats,
    });
  } catch (error) {
    console.error("[STATS_GET]", error);

    return NextResponse.json(
      {
        message: "Gagal mengambil statistik membaca",
      },
      {
        status: 500,
      }
    );
  }
}