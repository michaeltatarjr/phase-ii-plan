import { FLAG_LABEL, RECIPES, SNACKS } from "../data/recipes";
import type { Flag } from "../data/recipes";
import { WEEKS, WHEN_ORDER } from "../data/plan";
import type { Day, Entry, When } from "../data/plan";

export const SLOTS: { key: "B" | "L" | "S" | "D"; label: string; when: When }[] = [
  { key: "B", label: "Breakfast", when: "Morning" },
  { key: "L", label: "Lunch", when: "Midday" },
  { key: "S", label: "Snack", when: "Afternoon" },
  { key: "D", label: "Dinner", when: "Evening" },
];

export const LAST_RECIPE = Math.max(...Object.keys(RECIPES).map(Number));

export const FILTERS = [
  "All",
  "Quick",
  "Mexican",
  "Indian",
  "Italian",
  "German",
  "South American",
  "Eggs",
  "Chip swap",
  "Eat alone",
] as const;
export type RecipeFilter = (typeof FILTERS)[number];

export function entryName(e: Entry): string {
  if (typeof e.id === "number") return `#${e.id} ${RECIPES[e.id].name}`;
  return SNACKS[e.id].name;
}

export function entryFlags(e: Entry): Flag[] {
  if (typeof e.id === "number") return RECIPES[e.id].flags ?? [];
  return SNACKS[e.id].flags ?? [];
}

export type Act = { when: When; kind: string; text: string; recipe?: number };

export function activitiesFor(day: Day): Act[] {
  const acts: Act[] = [{ when: "Morning", kind: "Chore", text: "Gather and wash the eggs from the hens" }];
  for (const e of day.extras ?? []) acts.push({ when: e.when, kind: e.kind, text: e.text });
  for (const slot of SLOTS) {
    for (const e of day[slot.key]) {
      if (typeof e.id === "string") {
        acts.push({ when: slot.when, kind: "Snack", text: `Snack: ${SNACKS[e.id].name}` });
      } else if (e.left) {
        acts.push({ when: slot.when, kind: "Reheat", text: `${slot.label}: leftover`, recipe: e.id });
      } else {
        const quick = RECIPES[e.id].quick ? " (quick)" : "";
        acts.push({ when: slot.when, kind: `Cook${quick}`, text: `${slot.label}: make`, recipe: e.id });
      }
    }
  }
  // Array.prototype.sort is stable, so equal slots keep their insertion order.
  return acts.sort((a, b) => WHEN_ORDER.indexOf(a.when) - WHEN_ORDER.indexOf(b.when));
}

export function weekFlagCounts(week: Day[]): Record<Flag, number> {
  const counts: Record<Flag, number> = { oil: 0, nuts: 0, jerky: 0, c1221: 0, fruit: 0 };
  for (const day of week) {
    for (const slot of SLOTS) {
      for (const e of day[slot.key]) {
        for (const f of entryFlags(e)) counts[f] += 1;
      }
    }
  }
  return counts;
}

export type FlagRow = { flag: Flag; label: string; count: number; rule: string; ok: boolean };

export function limitRows(week: Day[]): FlagRow[] {
  const counts = weekFlagCounts(week);
  return (Object.keys(FLAG_LABEL) as Flag[]).map((flag) => ({
    flag,
    label: FLAG_LABEL[flag].label,
    count: counts[flag],
    rule: FLAG_LABEL[flag].rule,
    ok: counts[flag] <= FLAG_LABEL[flag].limit,
  }));
}

export function weekStats(week: Day[]) {
  let cooked = 0;
  let leftovers = 0;
  let quick = 0;
  let mexican = 0;
  let eggs = 0;
  for (const day of week) {
    for (const slot of SLOTS) {
      if (slot.key === "S") continue;
      for (const e of day[slot.key]) {
        if (typeof e.id !== "number") continue;
        const rec = RECIPES[e.id];
        if (e.left) {
          leftovers += 1;
          continue;
        }
        cooked += 1;
        if (rec.quick) quick += 1;
        if (rec.mexican) mexican += 1;
        if (rec.egg) eggs += 1;
      }
    }
  }
  return { cooked, leftovers, quick, mexican, eggs };
}

/** Where is each recipe on the plan? */
export function planUses(n: number): { week: number; day: string; slot: string; left: boolean }[] {
  const out: { week: number; day: string; slot: string; left: boolean }[] = [];
  WEEKS.forEach((w, wi) =>
    w.forEach((d) =>
      SLOTS.forEach((s) =>
        d[s.key].forEach((e) => {
          if (e.id === n) out.push({ week: wi + 1, day: d.name, slot: s.label, left: !!e.left });
        }),
      ),
    ),
  );
  return out;
}

/** Cook once, eat twice: leftover meals matched to the earlier meal with the same recipe. */
export function cookTwice(week: Day[]): { recipe: number; cooked: string; eaten: string }[] {
  const out: { recipe: number; cooked: string; eaten: string }[] = [];
  week.forEach((d, di) => {
    SLOTS.forEach((s) => {
      d[s.key].forEach((e) => {
        if (typeof e.id !== "number" || !e.left) return;
        for (let pi = di; pi >= 0; pi -= 1) {
          const prev = week[pi];
          const found = SLOTS.filter((ps) => pi < di || SLOTS.indexOf(ps) < SLOTS.indexOf(s)).find((ps) =>
            prev[ps.key].some((pe) => pe.id === e.id && !pe.left),
          );
          if (found) {
            out.push({
              recipe: e.id as number,
              cooked: `${prev.name} ${found.label.toLowerCase()}`,
              eaten: `${d.name} ${s.label.toLowerCase()}`,
            });
            return;
          }
        }
        out.push({
          recipe: e.id as number,
          cooked: `${week[Math.max(di - 1, 0)].name} evening (extra batch)`,
          eaten: `${d.name} ${s.label.toLowerCase()}`,
        });
      });
    });
  });
  return out;
}

export function tagsFor(n: number): string[] {
  const rec = RECIPES[n];
  const tags: string[] = [];
  if (rec.quick) tags.push("Quick");
  if (rec.chip) tags.push("Chip swap");
  if (rec.mexican) tags.push("Mexican");
  if (rec.cuisine) tags.push(rec.cuisine);
  if (rec.egg) tags.push("Eggs");
  if (rec.fluid) tags.push("Eat alone");
  if (rec.flags?.includes("c1221")) tags.push("12-21% carb");
  if (rec.flags?.includes("oil")) tags.push("Oil");
  if (rec.flags?.includes("nuts")) tags.push("Nuts");
  if (rec.flags?.includes("fruit")) tags.push("Fruit");
  return tags;
}

export function recipeIds(filter: RecipeFilter): number[] {
  return Object.keys(RECIPES)
    .map(Number)
    .filter((n) => filter === "All" || tagsFor(n).includes(filter));
}

/** Stable, storage-safe id fragment. */
export function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}
