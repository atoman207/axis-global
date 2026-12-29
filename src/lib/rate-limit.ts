import "server-only";
import { createHash, randomBytes } from "node:crypto";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_KEYS = 5000;

/** A new salt per process, so the hashes cannot be traced back to an address. */
const salt = randomBytes(16);
const attempts = new Map<string, number[]>();

/**
 * Counts per server instance. On a platform that runs many instances, put a
 * shared store or the platform's own firewall rules in front of it.
 */
export function allowRequest(ip: string, now = Date.now()): boolean {
  const key = createHash("sha256").update(salt).update(ip).digest("base64url");
  const recent = (attempts.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return false;

  if (attempts.size >= MAX_KEYS) {
    for (const [other, times] of attempts) {
      if (times.every((time) => now - time >= WINDOW_MS)) attempts.delete(other);
    }
    if (attempts.size >= MAX_KEYS) attempts.clear();
  }

  attempts.set(key, [...recent, now]);
  return true;
}
