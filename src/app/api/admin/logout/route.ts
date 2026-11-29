import { NextResponse } from "next/server";
import {
  clearSessionCookieHeader,
  readCookie,
  revokeAdminSessionToken,
  ADMIN_COOKIE,
} from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const token = readCookie(request.headers.get("cookie"), ADMIN_COOKIE);
  await revokeAdminSessionToken(token);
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
