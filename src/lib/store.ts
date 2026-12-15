/**
 * Server-side token store, shared across all visitors.
 *   fa:tokens  , the active overrides (hash: token id -> value)
 *   fa:versions, saved design snapshots (hash: id -> JSON{label,ts,overrides})
 *
 * Supports either KV provisioning: REST (KV_REST_API_URL/TOKEN -> @upstash/redis)
 * or a connection string (REDIS_URL -> ioredis). Degrades gracefully if neither
 * is set. Node-only (the /api/tokens route + the layout); never edge.
 */
import Redis from "ioredis";
import { Redis as UpstashRedis } from "@upstash/redis";

const KEY = "fa:tokens";
const VKEY = "fa:versions";
/** Generic server-side blob cache, one field per named payload. Currently the
 *  Horizon Scan run; see lib/horizon-scan/cache.ts for why it does not use the
 *  framework's fetch cache. */
const CKEY = "fa:cache";

const restUrl = process.env.KV_REST_API_URL;
const restToken = process.env.KV_REST_API_TOKEN;
const redisUrl = process.env.REDIS_URL;

interface Store {
  hgetall(key: string): Promise<Record<string, string>>;
  hset(key: string, field: string, value: string): Promise<void>;
  hsetMany(key: string, map: Record<string, string>): Promise<void>;
  hdel(key: string, field: string): Promise<void>;
  del(key: string): Promise<void>;
}

let store: Store | null | undefined;

function getStore(): Store | null {
  if (store !== undefined) return store;
  if (restUrl && restToken) {
    const r = new UpstashRedis({ url: restUrl, token: restToken });
    store = {
      hgetall: async (k) => (await r.hgetall<Record<string, string>>(k)) ?? {},
      hset: async (k, f, v) => void (await r.hset(k, { [f]: v })),
      hsetMany: async (k, m) => void (await r.hset(k, m)),
      hdel: async (k, f) => void (await r.hdel(k, f)),
      del: async (k) => void (await r.del(k)),
    };
  } else if (redisUrl) {
    const r = new Redis(redisUrl, { maxRetriesPerRequest: 3, lazyConnect: false });
    store = {
      hgetall: async (k) => ((await r.hgetall(k)) as Record<string, string>) ?? {},
      hset: async (k, f, v) => void (await r.hset(k, f, v)),
      hsetMany: async (k, m) => void (await r.hset(k, m)),
      hdel: async (k, f) => void (await r.hdel(k, f)),
      del: async (k) => void (await r.del(k)),
    };
  } else {
    store = null;
  }
  return store;
}

export function storeConfigured(): boolean {
  return getStore() !== null;
}

// ---- active overrides ----

export async function readOverrides(): Promise<Record<string, string>> {
  const s = getStore();
  if (!s) return {};
  try {
    return await s.hgetall(KEY);
  } catch {
    return {};
  }
}

export async function writeOverride(id: string, value: string): Promise<boolean> {
  const s = getStore();
  if (!s) return false;
  await s.hset(KEY, id, value);
  return true;
}

export async function deleteOverride(id: string): Promise<boolean> {
  const s = getStore();
  if (!s) return false;
  await s.hdel(KEY, id);
  return true;
}

export async function resetAllOverrides(): Promise<boolean> {
  const s = getStore();
  if (!s) return false;
  await s.del(KEY);
  return true;
}

/** Atomically replace the whole override set (used by undo/redo/restore). */
export async function replaceOverrides(map: Record<string, string>): Promise<boolean> {
  const s = getStore();
  if (!s) return false;
  await s.del(KEY);
  if (Object.keys(map).length) await s.hsetMany(KEY, map);
  return true;
}

// ---- generic blob cache ----

/** Returns the stored string for `name`, or null if absent / no store. */
export async function readCached(name: string): Promise<string | null> {
  const s = getStore();
  if (!s) return null;
  try {
    const all = await s.hgetall(CKEY);
    return all[name] ?? null;
  } catch {
    return null;
  }
}

export async function writeCached(name: string, value: string): Promise<boolean> {
  const s = getStore();
  if (!s) return false;
  try {
    await s.hset(CKEY, name, value);
    return true;
  } catch {
    return false;
  }
}

// ---- mock-up state, shared between editors ----

/**
 * State that belongs to the working mock-ups rather than to a browser: the
 * Instagram grid's order, deletions and crops. It lives here and not in
 * localStorage because two people arranging the same feed and seeing two
 * different feeds is not an arrangement.
 *
 * Deliberately NOT in `fa:cache`. A cache is something you may drop; this is
 * the only copy of a decision somebody made.
 */
const MKEY = "fa:mocks";

export interface MockRecord<T> {
  state: T;
  /** Editor id of whoever last saved. */
  by: string | null;
  at: number;
}

export async function readMock<T>(name: string): Promise<MockRecord<T> | null> {
  const s = getStore();
  if (!s) return null;
  try {
    const all = await s.hgetall(MKEY);
    const raw = all[name];
    if (!raw) return null;
    const v = typeof raw === "string" ? JSON.parse(raw) : (raw as MockRecord<T>);
    return v && typeof v === "object" && "state" in v ? v : null;
  } catch {
    return null;
  }
}

export async function writeMock<T>(
  name: string,
  state: T,
  by: string | null,
): Promise<MockRecord<T> | null> {
  const s = getStore();
  if (!s) return null;
  const rec: MockRecord<T> = { state, by, at: Date.now() };
  try {
    await s.hset(MKEY, name, JSON.stringify(rec));
    return rec;
  } catch {
    return null;
  }
}

// ---- versions (saved snapshots) ----

export interface VersionMeta {
  id: string;
  label: string;
  ts: number;
}

export async function listVersions(): Promise<VersionMeta[]> {
  const s = getStore();
  if (!s) return [];
  try {
    const raw = await s.hgetall(VKEY);
    return Object.entries(raw)
      .map(([id, json]) => {
        try {
          const v = typeof json === "string" ? JSON.parse(json) : (json as { label: string; ts: number });
          return { id, label: v.label, ts: v.ts };
        } catch {
          return null;
        }
      })
      .filter((v): v is VersionMeta => v !== null)
      .sort((a, b) => b.ts - a.ts);
  } catch {
    return [];
  }
}

export async function saveVersion(label: string, overrides: Record<string, string>): Promise<VersionMeta | null> {
  const s = getStore();
  if (!s) return null;
  const ts = Date.now();
  const id = String(ts);
  await s.hset(VKEY, id, JSON.stringify({ label: label || "Untitled", ts, overrides }));
  return { id, label: label || "Untitled", ts };
}

export async function getVersionOverrides(id: string): Promise<Record<string, string> | null> {
  const s = getStore();
  if (!s) return null;
  const raw = await s.hgetall(VKEY);
  const json = raw[id];
  if (!json) return null;
  try {
    const v = typeof json === "string" ? JSON.parse(json) : (json as { overrides: Record<string, string> });
    return v.overrides ?? {};
  } catch {
    return null;
  }
}

export async function deleteVersion(id: string): Promise<boolean> {
  const s = getStore();
  if (!s) return false;
  await s.hdel(VKEY, id);
  return true;
}

// ---- Specimens: pinned renders ----

/**
 * The Specimens gallery: configurations somebody chose to keep, one field per
 * pin. A pin is the sketch id, the values that differ from its defaults and a
 * small JPEG of what they rendered to, so the gallery can show the picture
 * without re-running every shader on page load. Like `fa:mocks`, this is the
 * only copy of a decision somebody made, so it is not in `fa:cache`.
 */
const SKEY = "fa:specimens";

export interface SpecimenPin {
  id: string;
  sketch: string;
  title: string;
  note: string;
  values: Record<string, number>;
  /** data:image/jpeg;base64,… */
  thumb: string;
  by: string | null;
  at: number;
}

export async function listSpecimenPins(): Promise<SpecimenPin[]> {
  const s = getStore();
  if (!s) return [];
  try {
    const raw = await s.hgetall(SKEY);
    return Object.values(raw)
      .map((json) => {
        try {
          return (typeof json === "string" ? JSON.parse(json) : json) as SpecimenPin;
        } catch {
          return null;
        }
      })
      .filter((v): v is SpecimenPin => v !== null && typeof v.id === "string")
      .sort((a, b) => b.at - a.at);
  } catch {
    return [];
  }
}

export async function writeSpecimenPin(pin: SpecimenPin): Promise<boolean> {
  const s = getStore();
  if (!s) return false;
  try {
    await s.hset(SKEY, pin.id, JSON.stringify(pin));
    return true;
  } catch {
    return false;
  }
}

export async function deleteSpecimenPin(id: string): Promise<boolean> {
  const s = getStore();
  if (!s) return false;
  try {
    await s.hdel(SKEY, id);
    return true;
  } catch {
    return false;
  }
}

// ---- Physarium's published presets ----

/**
 * Presets an editor published from the Physarium studio, for every visitor.
 * One hash, one field per preset, value = PublishedPreset JSON. Like the
 * mock-ups this is the only copy of somebody's decision, so it is not under
 * `fa:cache`.
 */
const PKEY = "fa:physarium-presets";

export interface PublishedPreset {
  id: string;
  name: string;
  /** Editor id of whoever published it. */
  by: string;
  at: number;
  snap: Record<string, unknown>;
}

export async function readPublishedPresets(): Promise<PublishedPreset[] | null> {
  const s = getStore();
  if (!s) return null;
  try {
    const all = await s.hgetall(PKEY);
    return Object.values(all)
      .map((raw) => (typeof raw === "string" ? JSON.parse(raw) : raw) as PublishedPreset)
      .filter((p) => p && typeof p.id === "string" && p.snap)
      .sort((a, b) => a.at - b.at);
  } catch {
    return null;
  }
}

export async function writePublishedPreset(p: PublishedPreset): Promise<boolean> {
  const s = getStore();
  if (!s) return false;
  try {
    await s.hset(PKEY, p.id, JSON.stringify(p));
    return true;
  } catch {
    return false;
  }
}

export async function deletePublishedPreset(id: string): Promise<boolean> {
  const s = getStore();
  if (!s) return false;
  try {
    await s.hdel(PKEY, id);
    return true;
  } catch {
    return false;
  }
}
