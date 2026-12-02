import { describe, expect, it } from "vitest";
import { adminEmails, fillPeriods, isAdmin, maskEmail, parseUserQuery } from "./admin";

describe("adminEmails", () => {
  it("reads a comma separated list", () => {
    expect(adminEmails(" Aisha@Example.com, beheer@example.com ,,")).toEqual([
      "aisha@example.com",
      "beheer@example.com",
    ]);
  });

  it("is empty when nothing is set", () => {
    expect(adminEmails("")).toEqual([]);
  });
});

describe("fillPeriods", () => {
  it("lists every period, with zero where nothing happened", () => {
    const counts = new Map([
      ["2026-11-24", 2],
      ["2026-11-26", 5],
    ]);
    expect(fillPeriods(counts, new Date("2026-11-26T00:00:00Z"), 3, 1)).toEqual([
      { period: "2026-11-24", count: 2 },
      { period: "2026-11-25", count: 0 },
      { period: "2026-11-26", count: 5 },
    ]);
  });
});

describe("isAdmin", () => {
  const allowed = ["beheer@example.com"];

  it("needs a listed and confirmed address", () => {
    expect(isAdmin({ email: "beheer@example.com", emailVerified: new Date() }, allowed)).toBe(true);
  });

  it("refuses a listed address that is not confirmed", () => {
    expect(isAdmin({ email: "beheer@example.com", emailVerified: null }, allowed)).toBe(false);
  });

  it("refuses a confirmed address that is not listed", () => {
    expect(isAdmin({ email: "iemand@example.com", emailVerified: new Date() }, allowed)).toBe(
      false,
    );
  });

  it("ignores the case of the address", () => {
    expect(isAdmin({ email: "Beheer@Example.com", emailVerified: new Date() }, allowed)).toBe(true);
  });
});

describe("parseUserQuery", () => {
  it("uses defaults for an empty address", () => {
    expect(parseUserQuery({})).toEqual({
      q: "",
      status: "all",
      sort: "createdAt",
      dir: "desc",
      page: 1,
    });
  });

  it("reads valid values", () => {
    expect(
      parseUserQuery(new URLSearchParams("q= piet &status=blocked&sort=letters&dir=asc&page=3")),
    ).toEqual({ q: "piet", status: "blocked", sort: "letters", dir: "asc", page: 3 });
  });

  it("ignores values that are not allowed", () => {
    expect(
      parseUserQuery({ status: "deleted", sort: "passwordHash", dir: "sideways", page: "-2" }),
    ).toEqual({ q: "", status: "all", sort: "createdAt", dir: "desc", page: 1 });
  });
});

describe("maskEmail", () => {
  it("keeps the first letter and the domain", () => {
    expect(maskEmail("admin@example.com")).toBe("a•••@example.com");
    expect(maskEmail("x@example.com")).toBe("x•••@example.com");
  });
});
