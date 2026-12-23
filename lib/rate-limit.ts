interface RateLimitEntry {
  timestamps: number[];
}

declare global {
  var _scdcRateLimits: Map<string, RateLimitEntry> | undefined;
}

const store = globalThis._scdcRateLimits ?? new Map<string, RateLimitEntry>();
globalThis._scdcRateLimits = store;

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export function checkRateLimit(
  bucket: string,
  identifier: string,
  limit: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const key = `${bucket}:${identifier}`;
  const now = Date.now();
  const cutoff = now - windowMs;

  const entry = store.get(key) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((t) => t > cutoff);

  if (entry.timestamps.length >= limit) {
    const oldest = entry.timestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    store.set(key, entry);
    return { allowed: false, retryAfterSec };
  }

  entry.timestamps.push(now);
  store.set(key, entry);

  // Light cleanup if map grows large
  if (store.size > 5000) {
    for (const [k, v] of store.entries()) {
      if (v.timestamps.every((t) => t <= cutoff)) store.delete(k);
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}
