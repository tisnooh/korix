type Entry = { count: number; resetAt: number };

const globalStore = globalThis as typeof globalThis & {
  korixContactRateLimit?: Map<string, Entry>;
};

const store = globalStore.korixContactRateLimit || new Map<string, Entry>();
globalStore.korixContactRateLimit = store;

const maxEntries = 10_000;
const sweepIntervalMs = 60_000;
let nextSweepAt = 0;

export function checkRateLimit(key: string, limit = 5, windowMs = 15 * 60 * 1000) {
  const now = Date.now();
  if (now >= nextSweepAt) {
    for (const [storedKey, entry] of store) {
      if (entry.resetAt <= now) store.delete(storedKey);
    }
    nextSweepAt = now + sweepIntervalMs;
  }

  const existing = store.get(key);

  if (!existing || existing.resetAt <= now) {
    if (!existing && store.size >= maxEntries) {
      return { allowed: false, remaining: 0, retryAfter: Math.max(1, Math.ceil((nextSweepAt - now) / 1000)) };
    }
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfter: 0 };
  }

  if (existing.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfter: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, remaining: limit - existing.count, retryAfter: 0 };
}
