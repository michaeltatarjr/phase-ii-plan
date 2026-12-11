import { describe, expect, it } from "vitest";
import {
  DEFAULT_STATE,
  parseState,
  sanitizeChecks,
  sanitizeRecipeId,
  sanitizeStartDate,
  toggleCheck,
} from "./storage";

describe("parseState", () => {
  it("returns defaults for empty, invalid and non-object input", () => {
    expect(parseState(null)).toEqual(DEFAULT_STATE);
    expect(parseState("not json")).toEqual(DEFAULT_STATE);
    expect(parseState("[1,2]")).toEqual(DEFAULT_STATE);
    expect(parseState("null")).toEqual(DEFAULT_STATE);
  });

  it("keeps valid values and repairs invalid ones", () => {
    const state = parseState(
      JSON.stringify({
        tab: "recipes",
        week: 2,
        day: 99,
        recipeId: 31,
        recipeOpen: true,
        filter: "Quick",
        goPane: "chips",
        prepPane: "batch",
        startDate: "2026-12-13",
        checks: { "a-w1-d0-1": true },
      }),
    );
    expect(state).toEqual({
      tab: "recipes",
      week: 2,
      day: 6,
      recipeId: 31,
      recipeOpen: true,
      filter: "Quick",
      goPane: "chips",
      prepPane: "batch",
      startDate: "2026-12-13",
      checks: { "a-w1-d0-1": true },
    });
  });

  it("drops unknown tabs, filters, panes and bad ids", () => {
    const state = parseState(
      JSON.stringify({ tab: "admin", filter: "<script>", goPane: "x", prepPane: "y", recipeId: 9999, startDate: "2026-02-30" }),
    );
    expect(state.tab).toBe(DEFAULT_STATE.tab);
    expect(state.filter).toBe("All");
    expect(state.goPane).toBe("grab");
    expect(state.prepPane).toBe("week");
    expect(state.recipeId).toBe(1);
    expect(state.startDate).toBeNull();
  });
});

describe("sanitizeRecipeId and sanitizeStartDate", () => {
  it("accepts only integer ids that exist", () => {
    expect(sanitizeRecipeId(36)).toBe(36);
    expect(sanitizeRecipeId(37)).toBe(1);
    expect(sanitizeRecipeId(1.5)).toBe(1);
    expect(sanitizeRecipeId("3")).toBe(1);
    expect(sanitizeRecipeId("__proto__")).toBe(1);
  });

  it("accepts only real ISO dates", () => {
    expect(sanitizeStartDate("2026-12-13")).toBe("2026-12-13");
    expect(sanitizeStartDate("2026-12-32")).toBeNull();
    expect(sanitizeStartDate(5)).toBeNull();
  });
});

describe("sanitizeChecks", () => {
  it("keeps only true values under safe keys", () => {
    expect(
      sanitizeChecks({
        "a-w1-d0-0": true,
        "bad key!": true,
        "a-w1-d0-1": false,
        "a-w1-d0-2": "yes",
        "__proto__": true,
        constructor: true,
      }),
    ).toEqual({ "a-w1-d0-0": true });
  });

  it("rejects non-objects and oversized keys", () => {
    expect(sanitizeChecks(null)).toEqual({});
    expect(sanitizeChecks([true])).toEqual({});
    expect(sanitizeChecks({ [`a${"b".repeat(200)}`]: true })).toEqual({});
  });

  it("caps the number of stored checks", () => {
    const many: Record<string, boolean> = {};
    for (let i = 0; i < 3000; i += 1) many[`k${i}`] = true;
    expect(Object.keys(sanitizeChecks(many)).length).toBeLessThanOrEqual(2000);
  });
});

describe("toggleCheck", () => {
  it("adds and removes checks without mutating the input", () => {
    const before = { "a-w1-d0-0": true as const };
    const added = toggleCheck(before, "a-w1-d0-1", true);
    expect(added).toEqual({ "a-w1-d0-0": true, "a-w1-d0-1": true });
    expect(before).toEqual({ "a-w1-d0-0": true });
    expect(toggleCheck(added, "a-w1-d0-1", false)).toEqual({ "a-w1-d0-0": true });
  });

  it("ignores unsafe ids", () => {
    expect(toggleCheck({}, "../etc", true)).toEqual({});
  });
});
