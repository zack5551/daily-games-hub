/**
 * Ranked attempts: one free ranked attempt per game per Eastern day.
 *
 * Sprint 1 stores attempts in the browser (LocalAttemptStore). This is for local play only
 * and is NOT a security boundary: production play limits must be enforced server-side
 * (see docs/DECISIONS.md, D-004). The AttemptStore interface is what a server-backed
 * store will implement.
 */
export type AttemptStatus = "in-progress" | "completed";

export interface AttemptRecord<TState = unknown> {
  gameId: string;
  dailyKey: string;
  status: AttemptStatus;
  startedAt: number;
  updatedAt: number;
  completedAt?: number;
  score?: number;
  /** Game-specific saved state, so an attempt can resume after a refresh. */
  state?: TState;
}

export interface AttemptStore {
  get<T = unknown>(gameId: string, dailyKey: string): AttemptRecord<T> | null;
  save<T = unknown>(record: AttemptRecord<T>): void;
  /** All saved attempts, newest first. */
  list(): AttemptRecord[];
  clear(gameId: string, dailyKey: string): void;
}

/** Minimal Storage shape so tests can pass an in-memory map. */
export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
  key(index: number): string | null;
  readonly length: number;
}

const PREFIX = "dailydrop:v1:attempt:";
const keyFor = (gameId: string, dailyKey: string) => `${PREFIX}${gameId}:${dailyKey}`;

export class LocalAttemptStore implements AttemptStore {
  constructor(private readonly storage: StorageLike | null) {}

  get<T>(gameId: string, dailyKey: string): AttemptRecord<T> | null {
    try {
      const raw = this.storage?.getItem(keyFor(gameId, dailyKey));
      if (!raw) return null;
      const rec = JSON.parse(raw) as AttemptRecord<T>;
      return rec.gameId === gameId && rec.dailyKey === dailyKey ? rec : null;
    } catch {
      return null;
    }
  }

  save<T>(record: AttemptRecord<T>): void {
    try {
      this.storage?.setItem(keyFor(record.gameId, record.dailyKey), JSON.stringify(record));
    } catch {
      /* storage full or unavailable: play continues without persistence */
    }
  }

  list(): AttemptRecord[] {
    const out: AttemptRecord[] = [];
    if (!this.storage) return out;
    try {
      for (let i = 0; i < this.storage.length; i++) {
        const k = this.storage.key(i);
        if (!k?.startsWith(PREFIX)) continue;
        const raw = this.storage.getItem(k);
        if (raw) out.push(JSON.parse(raw) as AttemptRecord);
      }
    } catch {
      return out;
    }
    return out.sort((a, b) => b.startedAt - a.startedAt);
  }

  clear(gameId: string, dailyKey: string): void {
    try {
      this.storage?.removeItem(keyFor(gameId, dailyKey));
    } catch {
      /* ignore */
    }
  }
}

/** Creates an in-memory StorageLike (tests, or browsers that block localStorage). */
export function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => void map.set(k, v),
    removeItem: (k) => void map.delete(k),
    key: (i) => [...map.keys()][i] ?? null,
    get length() {
      return map.size;
    },
  };
}
