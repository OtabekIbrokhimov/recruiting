import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "prs_admin";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

/** Production secret from bind-app-secrets; local fallback for this VM only. */
export function adminPassword(): string {
  const fromEnv = process.env.ADMIN_PASSWORD?.trim();
  if (fromEnv) return fromEnv;
  return "local-dev-admin";
}

export function isUsingLocalAdminFallback(): boolean {
  return !process.env.ADMIN_PASSWORD?.trim();
}

function sign(payload: string): string {
  return createHmac("sha256", adminPassword()).update(payload).digest("base64url");
}

export function createAdminSessionToken(): string {
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ exp }), "utf8").toString(
    "base64url",
  );
  return `${payload}.${sign(payload)}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = sign(payload);
  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  } catch {
    return false;
  }
  try {
    const raw = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as { exp?: unknown };
    return typeof raw.exp === "number" && raw.exp > Date.now();
  } catch {
    return false;
  }
}

export function passwordsMatch(input: string, expected: string): boolean {
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) {
    // Still run a compare to reduce timing noise on length mismatch.
    timingSafeEqual(Buffer.alloc(b.length), b);
    return false;
  }
  return timingSafeEqual(a, b);
}

export function readCookie(
  cookieHeader: string | null,
  name: string,
): string | undefined {
  if (!cookieHeader) return undefined;
  for (const part of cookieHeader.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) return decodeURIComponent(rest.join("="));
  }
  return undefined;
}

export function sessionCookieHeader(token: string): string {
  const secure =
    process.env.NODE_ENV === "production" || Boolean(process.env.CURSOR_APP_ID);
  return `${ADMIN_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}${secure ? "; Secure" : ""}`;
}

export function clearSessionCookieHeader(): string {
  const secure =
    process.env.NODE_ENV === "production" || Boolean(process.env.CURSOR_APP_ID);
  return `${ADMIN_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure ? "; Secure" : ""}`;
}

export function isAdminRequest(request: Request): boolean {
  const token = readCookie(request.headers.get("cookie"), ADMIN_COOKIE);
  return verifyAdminSessionToken(token);
}
