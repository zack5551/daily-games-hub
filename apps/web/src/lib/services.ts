import { GAME_CATALOG, LocalAttemptStore, createMemoryStorage, createRegistry, type StorageLike } from "@dailydrop/game-core";

/** Single app-wide instances. Swap LocalAttemptStore for a server-backed store in a later sprint. */
export const registry = createRegistry(GAME_CATALOG);

function browserStorage(): StorageLike | null {
  try {
    const s = window.localStorage;
    s.getItem("dailydrop:probe");
    return s;
  } catch {
    return null; // private mode or blocked storage
  }
}

export const storage: StorageLike = browserStorage() ?? createMemoryStorage();
export const attemptStore = new LocalAttemptStore(storage);
