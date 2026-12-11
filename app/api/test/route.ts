
import { getPrismaClient } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const result = await getPrismaClient().$queryRaw<Array<{ now: Date }>>`SELECT NOW() AS now`;

    return NextResponse.json({
      success: true,
      message: "Neon database connected!",
      time: result[0]?.now,
    });
  } catch (error) {
    console.error("Database error:", error);

    return NextResponse.json(
      { success: false, message: "Database connection failed" },
      { status: 500 }
    );
  }
}
