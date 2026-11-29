import { NextResponse } from "next/server";
import {
  adminPassword,
  createAdminSessionToken,
  isAdminConfigured,
  passwordsMatch,
  sessionCookieHeader,
} from "@/lib/admin-auth";
import { allowRequest, clientIp, MAX_BODY_BYTES } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!allowRequest(`admin-login:${ip}`)) {
    return NextResponse.json(
      { error: "Too many attempts. Try again later." },
      { status: 429 },
    );
  }

  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "Admin login is not configured." },
      { status: 503 },
    );
  }

  const lengthHeader = request.headers.get("content-length");
  if (lengthHeader) {
    const length = Number(lengthHeader);
    if (Number.isFinite(length) && length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Request too large." }, { status: 413 });
    }
  }

  let password = "";
  try {
    const buf = await request.arrayBuffer();
    if (buf.byteLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Request too large." }, { status: 413 });
    }
    const json = JSON.parse(new TextDecoder().decode(buf)) as {
      password?: unknown;
    };
    password = typeof json.password === "string" ? json.password : "";
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const expected = adminPassword();
  if (!expected || !passwordsMatch(password, expected)) {
    return NextResponse.json({ error: "Invalid password." }, { status: 401 });
  }

  const token = await createAdminSessionToken();
  if (!token) {
    return NextResponse.json(
      { error: "Admin login is not configured." },
      { status: 503 },
    );
  }

  return NextResponse.json(
    { ok: true },
    {
      headers: {
        "Set-Cookie": sessionCookieHeader(token),
        "Cache-Control": "private, no-store",
      },
    },
  );
}
