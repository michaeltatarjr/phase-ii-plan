import { describe, expect, it } from "vitest";
import { BATCH_BASES, BATCH_ORDER, WEEK_PREP } from "../data/batch";
import { RECIPES } from "../data/recipes";
import { prepStepId } from "../components/PrepView";

const ID = /^[a-z0-9-]+$/i;

describe("weekly prep data", () => {
  it("covers three weeks, each with a Sunday session", () => {
    expect(WEEK_PREP).toHaveLength(3);
    for (const week of WEEK_PREP) {
      expect(week.some((s) => s.id === "sun")).toBe(true);
    }
  });

  it("references only recipes that exist", () => {
    for (const week of WEEK_PREP) {
      for (const s of week) {
        for (const st of s.steps) {
          for (const n of st.recipes ?? []) expect(RECIPES[n], `recipe ${n}`).toBeDefined();
        }
      }
    }
    for (const b of BATCH_BASES) {
      for (const n of b.feeds) expect(RECIPES[n], `recipe ${n}`).toBeDefined();
    }
  });

  it("produces unique, storage-safe checklist ids", () => {
    const seen = new Set<string>();
    WEEK_PREP.forEach((week, wi) =>
      week.forEach((s) =>
        s.steps.forEach((st) => {
          const id = prepStepId(wi, s.id, st.id);
          expect(id).toMatch(ID);
          expect(seen.has(id)).toBe(false);
          seen.add(id);
        }),
      ),
    );
  });

  it("gives every step a positive duration and a purpose", () => {
    for (const week of WEEK_PREP) {
      for (const s of week) {
        for (const st of s.steps) {
          expect(st.mins).toBeGreaterThan(0);
          expect(st.feeds.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("has batch bases with unique ids and a full storage story", () => {
    const ids = BATCH_BASES.map((b) => b.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const b of BATCH_BASES) {
      expect(b.how.length).toBeGreaterThan(0);
      expect(b.store.length).toBeGreaterThan(0);
      expect(b.freeze.length).toBeGreaterThan(0);
      expect(b.reheat.length).toBeGreaterThan(0);
    }
    expect(BATCH_ORDER.length).toBeGreaterThan(3);
  });

  it("keeps the prep text free of dairy, pork and peanuts", () => {
    const text = JSON.stringify([WEEK_PREP, BATCH_BASES, BATCH_ORDER]).toLowerCase();
    expect(text).not.toMatch(/\b(cheese|yogurt|milk|butter|bacon|pork|peanut)\b/);
  });
});
