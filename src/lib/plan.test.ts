import { describe, expect, it } from "vitest";
import { CHIP_PICKUP } from "../data/chips";
import { VERIFIED } from "../data/go";
import { WEEKS } from "../data/plan";
import { FLAG_LABEL, RECIPES, SNACKS } from "../data/recipes";
import { SHOPPING } from "../data/shopping";
import {
  LAST_RECIPE,
  SLOTS,
  activitiesFor,
  cookTwice,
  limitRows,
  planUses,
  recipeIds,
  slug,
  tagsFor,
  weekStats,
} from "./plan";

describe("plan data integrity", () => {
  it("has three weeks of seven days", () => {
    expect(WEEKS).toHaveLength(3);
    for (const week of WEEKS) {
      expect(week.map((d) => d.name)).toEqual([
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ]);
    }
  });

  it("references only recipes and snacks that exist", () => {
    for (const week of WEEKS) {
      for (const day of week) {
        for (const slot of SLOTS) {
          expect(day[slot.key].length).toBeGreaterThan(0);
          for (const e of day[slot.key]) {
            if (typeof e.id === "number") {
              expect(RECIPES[e.id]).toBeDefined();
            } else {
              expect(SNACKS[e.id]).toBeDefined();
            }
          }
        }
      }
    }
  });

  it("has contiguous recipe ids 1..LAST_RECIPE", () => {
    const ids = Object.keys(RECIPES).map(Number).sort((a, b) => a - b);
    expect(ids).toEqual(Array.from({ length: LAST_RECIPE }, (_, i) => i + 1));
  });

  it("schedules every core recipe at least once", () => {
    // Cuisine recipes (#37-56) are swap-in dinners and are deliberately not on the three-week plan.
    for (const id of Object.keys(RECIPES).map(Number)) {
      if (RECIPES[id].cuisine) continue;
      expect(planUses(id).length, `recipe #${id}`).toBeGreaterThan(0);
    }
  });

  it("groups the cuisine recipes five to a cuisine", () => {
    expect(recipeIds("Indian")).toEqual([37, 38, 39, 40, 41]);
    expect(recipeIds("Italian")).toEqual([42, 43, 44, 45, 46]);
    expect(recipeIds("German")).toEqual([47, 48, 49, 50, 51]);
    expect(recipeIds("South American")).toEqual([52, 53, 54, 55, 56]);
  });

  it("keeps cuisine recipes within the oil and fruit caps by tagging them", () => {
    expect(tagsFor(54)).toContain("Oil");
    expect(tagsFor(48)).toContain("Fruit");
    expect(tagsFor(56)).toContain("Eat alone");
  });

  it("gives every recipe ingredients and steps", () => {
    for (const rec of Object.values(RECIPES)) {
      expect(rec.ingredients.length).toBeGreaterThan(0);
      expect(rec.steps.length).toBeGreaterThan(0);
    }
  });
});

describe("diet rules", () => {
  it("keeps every week within the handout's limited-food caps", () => {
    for (const week of WEEKS) {
      for (const row of limitRows(week)) {
        expect(row.ok, `${row.label}: ${row.count}`).toBe(true);
      }
    }
  });

  it("defines a cap for every limited flag", () => {
    for (const flag of Object.keys(FLAG_LABEL)) {
      expect(FLAG_LABEL[flag as keyof typeof FLAG_LABEL].limit).toBeGreaterThan(0);
    }
  });

  it("has no dairy in recipes, snacks or shopping lists", () => {
    const dairy = /\b(yogurt|yoghurt|cottage|cheese|milk|kefir|cream|whey)\b|\bbutter\b(?!\s+lettuce)/i;
    const texts = [
      ...Object.values(RECIPES).flatMap((r) => [r.name, ...r.ingredients, ...r.steps]),
      ...Object.values(SNACKS).map((s) => s.name),
      ...SHOPPING.flat().flatMap((g) => [g.group, ...g.items]),
    ];
    for (const text of texts) {
      expect(text, text).not.toMatch(dairy);
    }
  });

  it("has no pork, canola or peanuts in recipes or shopping lists", () => {
    const banned = /\b(pork|bacon|ham|sausage|canola|peanuts?)\b/i;
    const allowedNegation = /no peanuts|no canola/i;
    const texts = [
      ...Object.values(RECIPES).flatMap((r) => [...r.ingredients, ...r.steps]),
      ...SHOPPING.flat().flatMap((g) => g.items),
    ];
    for (const text of texts) {
      if (allowedNegation.test(text)) continue;
      expect(text, text).not.toMatch(banned);
    }
  });

  it("keeps recipe tags and quick dishes consistent", () => {
    expect(tagsFor(1)).toContain("Quick");
    expect(tagsFor(33)).toContain("Chip swap");
    expect(recipeIds("Chip swap")).toEqual([31, 32, 33, 34, 35, 36]);
    expect(recipeIds("All")).toHaveLength(LAST_RECIPE);
  });

  it("only links to https pages", () => {
    for (const v of VERIFIED) {
      expect(v.link.startsWith("https://")).toBe(true);
    }
    expect(CHIP_PICKUP.length).toBeGreaterThan(0);
  });
});

describe("plan helpers", () => {
  it("builds a sorted activity roster that starts with the egg chore", () => {
    const acts = activitiesFor(WEEKS[0][0]);
    expect(acts[0].text).toContain("eggs");
    const order = ["Morning", "Midday", "Afternoon", "Evening"];
    const ranks = acts.map((a) => order.indexOf(a.when));
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
  });

  it("matches every leftover meal to a cook-ahead entry", () => {
    for (const week of WEEKS) {
      const leftovers = week.flatMap((d) => SLOTS.flatMap((s) => d[s.key].filter((e) => e.left)));
      expect(cookTwice(week)).toHaveLength(leftovers.length);
    }
  });

  it("counts meals in weekly stats", () => {
    const stats = weekStats(WEEKS[0]);
    const slots = WEEKS[0].flatMap((d) => [d.B, d.L, d.D]);
    const recipeEntries = slots.flat().filter((e) => typeof e.id === "number").length;
    // Every one of the 21 main meals is covered; some carry a side recipe.
    expect(slots.every((m) => m.length > 0)).toBe(true);
    expect(stats.cooked + stats.leftovers).toBe(recipeEntries);
    expect(recipeEntries).toBeGreaterThanOrEqual(21);
  });

  it("makes storage-safe slugs", () => {
    expect(slug("Chicken breasts (#5, #7)")).toBe("chicken-breasts-5-7");
    expect(slug("  --Hello World!!  ")).toBe("hello-world");
  });
});
