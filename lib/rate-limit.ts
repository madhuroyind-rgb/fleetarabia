// Best-effort throttle for the public forms, kept in this server's memory. Not a substitute for a
// shared store if the site ever runs on several servers.
//
// Two limits: a small one per visitor address, and a wide one for all visitors together. The address
// comes from a header that a sender can invent, so the second limit is what stops a flood of requests
// with a new address each time. It is far above normal traffic.
const WINDOW_MS = 10 * 60 * 1000;

export function createRateLimit({ perVisitor, total }: { perVisitor: number; total: number }) {
  const byAddress = new Map<string, number[]>();
  let all: number[] = [];

  return function isLimited(request: Request): boolean {
    const now = Date.now();
    const recent = (times: number[]) => times.filter((time) => now - time < WINDOW_MS);
    const address =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip")?.trim() ||
      "";

    // Without an address every visitor would share one small bucket and real leads could be refused,
    // so only the wide limit applies then.
    if (address) {
      const hits = recent(byAddress.get(address) ?? []);
      if (hits.length >= perVisitor) return true;
      byAddress.set(address, [...hits, now]);
      if (byAddress.size > 5000) {
        for (const [key, times] of byAddress) if (recent(times).length === 0) byAddress.delete(key);
      }
    }

    all = recent(all);
    if (all.length >= total) return true;
    all.push(now);
    return false;
  };
}
