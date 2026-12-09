/**
 * Soirée de Noël RSVP storage.
 *
 * One Redis hash holds every RSVP, keyed by the normalised email. HSETNX makes
 * "first RSVP for this email wins" atomic, so double-taps and different
 * capitalisation / stray spaces can never create a second entry.
 *
 * Production needs an Upstash Redis database (Vercel → Storage → Upstash Redis),
 * which provides KV_REST_API_URL / KV_REST_API_TOKEN (or the UPSTASH_* names).
 * Without them, local dev falls back to an in-memory store; production fails closed.
 */

export const RSVP_CAPACITY = 28;
export const RSVP_STATUSES = ["pending", "confirmed", "waitlisted", "declined"] as const;
export const RSVP_ATTENDING = ["yes", "maybe", "no"] as const;
export type RsvpAttending = (typeof RSVP_ATTENDING)[number];
export type RsvpStatus = (typeof RSVP_STATUSES)[number];

export type Rsvp = {
  name: string;
  email: string; // as typed (trimmed) — shown to staff
  createdAt: string; // ISO timestamp
  attending: RsvpAttending; // what the guest answered
  status: RsvpStatus;
};

const HASH_KEY = "rsvp:soiree-de-noel-2026";

/** Lowercase and remove every whitespace character, so "  Jane@X.com " === "jane@x.com". */
export function normalizeEmail(raw: string): string {
  return raw.replace(/\s+/g, "").toLowerCase();
}

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

const devStore: Map<string, string> =
  ((globalThis as unknown as { __rsvpDev?: Map<string, string> }).__rsvpDev ??= new Map());

export function rsvpStorageConfigured(): boolean {
  return Boolean((url && token) || process.env.NODE_ENV !== "production");
}

async function redis(command: (string | number)[]): Promise<unknown> {
  const response = await fetch(url as string, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  const body = (await response.json()) as { result?: unknown; error?: string };
  if (!response.ok || body.error) throw new Error(body.error ?? `Redis ${response.status}`);
  return body.result;
}

const useRedis = () => Boolean(url && token);

/**
 * Returns true if saved as a new RSVP. A repeat email is never added twice; the
 * one exception is a guest who is still Pending/Declined changing their answer,
 * which updates their existing entry (original timestamp kept).
 */
export async function addRsvp(rsvp: Rsvp): Promise<boolean> {
  const field = normalizeEmail(rsvp.email);
  const value = JSON.stringify(rsvp);
  const created = useRedis()
    ? (await redis(["HSETNX", HASH_KEY, field, value])) === 1
    : !devStore.has(field) && (devStore.set(field, value), true);
  if (created) return true;

  const raw = useRedis() ? ((await redis(["HGET", HASH_KEY, field])) as string | null) : devStore.get(field);
  if (!raw) return false;
  const existing = JSON.parse(raw) as Rsvp;
  if (existing.status !== "pending" && existing.status !== "declined") return false;
  const next = JSON.stringify({ ...existing, name: rsvp.name, attending: rsvp.attending, status: rsvp.status });
  if (useRedis()) await redis(["HSET", HASH_KEY, field, next]);
  else devStore.set(field, next);
  return false;
}

export async function listRsvps(): Promise<(Rsvp & { key: string })[]> {
  let entries: [string, string][];
  if (useRedis()) {
    const flat = (await redis(["HGETALL", HASH_KEY])) as string[];
    entries = [];
    for (let i = 0; i < flat.length; i += 2) entries.push([flat[i], flat[i + 1]]);
  } else {
    entries = [...devStore.entries()];
  }
  return entries
    .map(([key, value]) => ({ key, ...(JSON.parse(value) as Rsvp) }))
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function setRsvpStatus(key: string, status: RsvpStatus): Promise<void> {
  let raw: string | null;
  if (useRedis()) raw = (await redis(["HGET", HASH_KEY, key])) as string | null;
  else raw = devStore.get(key) ?? null;
  if (!raw) return;
  const next = JSON.stringify({ ...(JSON.parse(raw) as Rsvp), status });
  if (useRedis()) await redis(["HSET", HASH_KEY, key, next]);
  else devStore.set(key, next);
}
