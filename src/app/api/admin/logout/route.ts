import { NextResponse } from "next/server";
import { clearSessionCookieHeader } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST() {
  return NextResponse.json(
    { ok: true },
    {
      headers: {
        "Set-Cookie": clearSessionCookieHeader(),
        "Cache-Control": "private, no-store",
      },
    },
  );
}
