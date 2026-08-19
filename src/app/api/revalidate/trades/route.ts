import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    { ok: false, reason: "Trades ingest ships with Lab 3." },
    { status: 501 },
  );
}
