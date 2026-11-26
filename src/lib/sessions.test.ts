import { describe, expect, it } from "vitest";
import { isSessionValid } from "./sessions";

const now = new Date("2026-11-26T12:00:00Z");
const minutesAgo = (minutes: number) => new Date(now.getTime() - minutes * 60_000);

describe("isSessionValid", () => {
  it("ends a normal session after 30 minutes without activity", () => {
    const row = { remember: false, createdAt: minutesAgo(600) };
    expect(isSessionValid({ ...row, lastSeenAt: minutesAgo(29) }, now)).toBe(true);
    expect(isSessionValid({ ...row, lastSeenAt: minutesAgo(31) }, now)).toBe(false);
  });

  it("keeps a remembered session for 30 days, active or not", () => {
    const row = { remember: true, lastSeenAt: minutesAgo(60 * 24 * 20) };
    expect(isSessionValid({ ...row, createdAt: minutesAgo(60 * 24 * 29) }, now)).toBe(true);
    expect(isSessionValid({ ...row, createdAt: minutesAgo(60 * 24 * 31) }, now)).toBe(false);
  });
});
