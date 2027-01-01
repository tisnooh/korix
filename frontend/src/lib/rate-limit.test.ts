import { expect, it, vi } from "vitest";
import { checkRateLimit } from "./rate-limit";

it("plafonne le nombre de clients suivis et libère les fenêtres expirées", () => {
  vi.useFakeTimers();
  try {
    expect(checkRateLimit("visitor", 1, 1000).allowed).toBe(true);
    expect(checkRateLimit("visitor", 1, 1000).allowed).toBe(false);

    for (let i = 0; i < 10_000; i++) checkRateLimit(`test-${i}`, 1, 1000);
    expect(checkRateLimit("au-delà-du-plafond", 1, 1000).allowed).toBe(false);

    vi.advanceTimersByTime(60_000);
    expect(checkRateLimit("au-delà-du-plafond", 1, 1000).allowed).toBe(true);
  } finally {
    vi.useRealTimers();
  }
});
