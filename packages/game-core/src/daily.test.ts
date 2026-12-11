import { formatCountdown, getDailyKey, getDropNumber, msUntilNextReset } from "./daily";

describe("daily keys (America/Toronto)", () => {
  it("uses the Eastern date, not UTC", () => {
    // 03:30 UTC on Dec 12 is still 22:30 Dec 11 in Toronto (EST, UTC-5).
    expect(getDailyKey(new Date("2026-12-12T03:30:00Z"))).toBe("2026-12-11");
    expect(getDailyKey(new Date("2026-12-12T05:00:00Z"))).toBe("2026-12-12");
  });

  it("handles summer time (EDT, UTC-4)", () => {
    expect(getDailyKey(new Date("2026-07-01T03:59:59Z"))).toBe("2026-06-30");
    expect(getDailyKey(new Date("2026-07-01T04:00:00Z"))).toBe("2026-07-01");
  });

  it("counts down to Eastern midnight", () => {
    // 23:00 EST -> 1 hour left
    expect(msUntilNextReset(new Date("2026-12-12T04:00:00Z"))).toBe(3_600_000);
  });

  it("is correct on the 23-hour spring-forward day", () => {
    // 2026-03-08 00:30 EST (05:30Z). Next midnight is 2026-03-09 00:00 EDT (04:00Z): 22.5 h.
    expect(msUntilNextReset(new Date("2026-03-08T05:30:00Z"))).toBe(22.5 * 3_600_000);
  });

  it("is correct on the 25-hour fall-back day", () => {
    // 2026-11-01 00:30 EDT (04:30Z). Next midnight is 2026-11-02 00:00 EST (05:00Z): 24.5 h.
    expect(msUntilNextReset(new Date("2026-11-01T04:30:00Z"))).toBe(24.5 * 3_600_000);
  });

  it("numbers drops from launch day", () => {
    expect(getDropNumber("2026-12-11")).toBe(1);
    expect(getDropNumber("2026-12-25")).toBe(15);
    expect(getDropNumber("2027-01-01")).toBe(22);
  });

  it("formats countdowns", () => {
    expect(formatCountdown(3_723_000)).toBe("01:02:03");
    expect(formatCountdown(-5)).toBe("00:00:00");
  });
});
