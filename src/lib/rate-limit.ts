interface RateLimitEntry {
  timestamps: number[];
}

interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS = 5;
const MAX_KEYS = 2000;

const store = new Map<string, RateLimitEntry>();

/**
 * Simple in-memory sliding-window IP rate limiter for /api/contact.
 */
export function checkRateLimit(key: string): RateLimitResult {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;

  // Keep memory bounded across long-lived warm instances
  if (store.size > MAX_KEYS) {
    for (const [entryKey, entry] of store.entries()) {
      const recent = entry.timestamps.filter((ts) => ts > windowStart);
      if (recent.length === 0) {
        store.delete(entryKey);
      }
    }
  }

  const existing = store.get(key);
  const recentTimestamps = existing
    ? existing.timestamps.filter((ts) => ts > windowStart)
    : [];

  if (recentTimestamps.length >= MAX_REQUESTS) {
    const oldest = recentTimestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + WINDOW_MS - now) / 1000)
    );
    store.set(key, { timestamps: recentTimestamps });
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  recentTimestamps.push(now);
  store.set(key, { timestamps: recentTimestamps });

  return {
    allowed: true,
    remaining: Math.max(0, MAX_REQUESTS - recentTimestamps.length),
    retryAfterSeconds: 0,
  };
}
