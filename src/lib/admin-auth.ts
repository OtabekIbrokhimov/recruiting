import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { sql } from "./db";

export const ADMIN_COOKIE = "prs_admin";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

/** Requires ADMIN_PASSWORD from the environment. No shipped fallback credential. */
export function adminPassword(): string | null {
  const fromEnv = process.env.ADMIN_PASSWORD?.trim();
  return fromEnv ? fromEnv : null;
}

export function isAdminConfigured(): boolean {
  return adminPassword() !== null;
}

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

type SessionClaims = { exp: number; jti: string };

export async function createAdminSessionToken(): Promise<string | null> {
  const secret = adminPassword();
  if (!secret) return null;
  const exp = Date.now() + SESSION_TTL_MS;
  const jti = randomBytes(16).toString("hex");
  const payload = Buffer.from(JSON.stringify({ exp, jti } satisfies SessionClaims), "utf8").toString(
    "base64url",
  );
  await sql(
    `insert into admin_sessions (jti, expires_at) values ($1, to_timestamp($2 / 1000.0))
     on conflict (jti) do nothing`,
    [jti, exp],
  );
  return `${payload}.${sign(payload, secret)}`;
}

export async function verifyAdminSessionToken(
  token: string | undefined,
): Promise<boolean> {
  const secret = adminPassword();
  if (!secret || !token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = sign(payload, secret);
  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  } catch {
    return false;
  }
  let claims: SessionClaims;
  try {
    claims = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as SessionClaims;
    if (typeof claims.exp !== "number" || claims.exp <= Date.now()) return false;
    if (typeof claims.jti !== "string" || claims.jti.length < 8) return false;
  } catch {
    return false;
  }

  const rows = await sql<{ jti: string; revoked_at: string | null }>(
    `select jti, revoked_at from admin_sessions where jti = $1 and expires_at > now()`,
    [claims.jti],
  );
  const row = rows[0];
  if (!row || row.revoked_at) return false;
  return true;
}

export async function revokeAdminSessionToken(
  token: string | undefined,
): Promise<void> {
  if (!token) return;
  const [payload] = token.split(".");
  if (!payload) return;
  try {
    const claims = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as SessionClaims;
    if (typeof claims.jti === "string") {
      await sql(
        `update admin_sessions set revoked_at = now() where jti = $1 and revoked_at is null`,
        [claims.jti],
      );
    }
  } catch {
    /* ignore malformed */
  }
}

export function passwordsMatch(input: string, expected: string): boolean {
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) {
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

export async function isAdminRequest(request: Request): Promise<boolean> {
  if (!isAdminConfigured()) return false;
  const token = readCookie(request.headers.get("cookie"), ADMIN_COOKIE);
  return verifyAdminSessionToken(token);
}
