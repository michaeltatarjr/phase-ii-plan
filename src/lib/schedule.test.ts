import { describe, expect, it } from "vitest";
import { clampIndex, parseIsoDate, positionFor, toIsoDate } from "./schedule";

describe("parseIsoDate", () => {
  it("accepts real dates and rejects impossible ones", () => {
    expect(parseIsoDate("2026-12-13")).not.toBeNull();
    expect(parseIsoDate("2026-02-30")).toBeNull();
    expect(parseIsoDate("2026-13-01")).toBeNull();
    expect(parseIsoDate("12/13/2026")).toBeNull();
    expect(parseIsoDate(20261213)).toBeNull();
    expect(parseIsoDate(null)).toBeNull();
  });
});

describe("toIsoDate", () => {
  it("formats local dates", () => {
    expect(toIsoDate(new Date(2026, 11, 5))).toBe("2026-12-05");
  });
});

describe("positionFor", () => {
  // 2026-12-13 is a Sunday.
  it("starts on the Sunday of the chosen week", () => {
    expect(positionFor("2026-12-13", new Date(2026, 11, 13))).toEqual({
      started: true,
      week: 0,
      day: 0,
      cycle: 1,
    });
  });

  it("lands on the matching weekday when starting mid-week", () => {
    // Thursday Dec 10 start: snaps to Sunday Dec 6, so Dec 10 is Week 1 Thursday.
    expect(positionFor("2026-12-10", new Date(2026, 11, 10))).toEqual({
      started: true,
      week: 0,
      day: 4,
      cycle: 1,
    });
  });

  it("advances weeks and wraps after three weeks", () => {
    expect(positionFor("2026-12-13", new Date(2026, 11, 20))).toMatchObject({ week: 1, day: 0, cycle: 1 });
    expect(positionFor("2026-12-13", new Date(2026, 11, 27))).toMatchObject({ week: 2, day: 0, cycle: 1 });
    expect(positionFor("2026-12-13", new Date(2027, 0, 3))).toMatchObject({ week: 0, day: 0, cycle: 2 });
  });

  it("reports days until a future start", () => {
    expect(positionFor("2026-12-20", new Date(2026, 11, 13))).toEqual({ started: false, daysUntil: 7 });
  });

  it("returns null without a valid start date", () => {
    expect(positionFor(null, new Date())).toBeNull();
    expect(positionFor("nope", new Date())).toBeNull();
  });
});

describe("clampIndex", () => {
  it("clamps into range and rejects non-numbers", () => {
    expect(clampIndex(9, 6)).toBe(6);
    expect(clampIndex(-3, 6)).toBe(0);
    expect(clampIndex(2.9, 6)).toBe(2);
    expect(clampIndex("3", 6)).toBe(0);
    expect(clampIndex(Number.NaN, 6)).toBe(0);
  });
});
