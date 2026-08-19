import { NextResponse } from "next/server";
import meta from "@/data/trades-meta.json";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const auth = request.headers.get("authorization");
  if (secret && auth !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, reason: "Unauthorized." }, { status: 401 });
  }
  return NextResponse.json({
    ok: true,
    note: "Trade data is a committed snapshot. Run npm run ingest:trades and redeploy to refresh. Vercel cannot rewrite public/data at request time on the free tier.",
    snapshot: meta,
  });
}
