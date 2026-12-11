import { LocalAttemptStore, createMemoryStorage } from "./attempts";

describe("LocalAttemptStore", () => {
  it("stores one attempt per game per day", () => {
    const store = new LocalAttemptStore(createMemoryStorage());
    expect(store.get("rare-crimes", "2026-12-11")).toBeNull();
    store.save({ gameId: "rare-crimes", dailyKey: "2026-12-11", status: "in-progress", startedAt: 1, updatedAt: 1 });
    expect(store.get("rare-crimes", "2026-12-11")?.status).toBe("in-progress");
    expect(store.get("rare-crimes", "2026-12-12")).toBeNull();
    expect(store.get("fake-newsroom", "2026-12-11")).toBeNull();
  });

  it("lists attempts newest first and ignores other keys", () => {
    const storage = createMemoryStorage();
    storage.setItem("unrelated", "1");
    const store = new LocalAttemptStore(storage);
    store.save({ gameId: "a", dailyKey: "2026-12-11", status: "completed", startedAt: 1, updatedAt: 1 });
    store.save({ gameId: "b", dailyKey: "2026-12-11", status: "completed", startedAt: 2, updatedAt: 2 });
    expect(store.list().map((r) => r.gameId)).toEqual(["b", "a"]);
  });

  it("survives broken JSON and missing storage", () => {
    const storage = createMemoryStorage();
    storage.setItem("dailydrop:v1:attempt:a:2026-12-11", "{not json");
    expect(new LocalAttemptStore(storage).get("a", "2026-12-11")).toBeNull();
    expect(new LocalAttemptStore(null).list()).toEqual([]);
  });
});
