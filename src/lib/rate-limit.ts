type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

const WINDOW_MS = 15 * 60 * 1000;
const MAX_HITS = 12;

/**
 * Prefer the right-most X-Forwarded-For hop (platform / edge), then X-Real-IP.
 * Never trust the left-most client-supplied value alone.
 */
export function clientIp(request: Request): string {
  const real = request.headers.get("x-real-ip")?.trim();
  if (real) return real;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);
    const last = parts[parts.length - 1];
    if (last) return last;
  }
  return "unknown";
}

/** Returns true when the caller is within the limit. */
export function allowRequest(key: string, maxHits = MAX_HITS): boolean {
  const now = Date.now();
  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (existing.count >= maxHits) {
    return false;
  }
  existing.count += 1;
  return true;
}

export const MAX_BODY_BYTES = 16_384;
export const MAX_PUBLIC_POSTS_PER_WINDOW = 8;
