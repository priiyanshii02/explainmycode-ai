// app/lib/rateLimit.ts
// Simple in-memory rate limiter (per-IP, resets on server restart).
// For production, replace with Redis / Upstash.

const DAILY_LIMIT = Number(process.env.FREE_DAILY_LIMIT ?? 3);

interface UsageEntry {
  count: number;
  resetAt: number; // unix ms
}

const store = new Map<string, UsageEntry>();

export function checkRateLimit(ip: string): {
  allowed: boolean;
  remaining: number;
  resetAt: number;
} {
  const now = Date.now();
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  const resetAt = midnight.getTime();

  let entry = store.get(ip);

  if (!entry || now >= entry.resetAt) {
    entry = { count: 0, resetAt };
    store.set(ip, entry);
  }

  if (entry.count >= DAILY_LIMIT) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }

  entry.count += 1;
  return {
    allowed: true,
    remaining: DAILY_LIMIT - entry.count,
    resetAt: entry.resetAt,
  };
}
