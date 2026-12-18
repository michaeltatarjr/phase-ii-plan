import { WEEKS } from "../data/plan";
import type { Meal } from "../data/plan";
import { FLAG_LABEL, RECIPES, SNACKS } from "../data/recipes";
import { SLOTS, tagsFor } from "./plan";

export const MARKDOWN_TITLE = "Phase II Recipes: Cholesterol Lowering Diet";

const SECTIONS: { title: string; note?: string; ids: number[] }[] = [
  { title: "Breakfast", ids: [1, 2, 3, 4] },
  { title: "Lunch", ids: [5, 6, 7, 8] },
  { title: "Dinner", ids: [9, 10, 11, 12, 13, 14, 15, 16] },
  {
    title: "Limited-tier dishes (count toward the weekly limits)",
    note: "These use beans, lentils, chickpeas or sweet potato from the 12-21% carb tier. Keep them to 2-3 times per week.",
    ids: [17, 18, 19],
  },
  {
    title: "Mexican-style and quick dishes",
    note: "Lettuce, cabbage and collard leaves replace flour and corn tortillas, which are processed grains.",
    ids: [20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    title: "Chip swaps (for corn and potato chip cravings)",
    note: "The handout has no chips. These crunchy snacks are built from foods it does allow. Popcorn and oven potato chips count toward the 12-21% carb limit.",
    ids: [31, 32, 33, 34, 35, 36],
  },
  {
    title: "Indian",
    note: "Dairy-free by design. Yogurt marinades are replaced with lemon juice or apple cider vinegar and spices, and cream is replaced with blended onion and tomato.",
    ids: [37, 38, 39, 40, 41],
  },
  {
    title: "Italian",
    note: "No pasta, bread or cheese. Zucchini, spaghetti squash and eggplant do the heavy lifting.",
    ids: [42, 43, 44, 45, 46],
  },
  {
    title: "German",
    note: "Cabbage, sauerkraut, turnips, rutabaga, mustard and vinegar are all on-plan. Traditional pork and beef are swapped for turkey, chicken and fish.",
    ids: [47, 48, 49, 50, 51],
  },
  {
    title: "South American",
    note: "Peru, Argentina, Brazil and Colombia. Lime and lemon juice (pure, no additives) bring the brightness, and beans, plantain, yuca and rice are skipped.",
    ids: [52, 53, 54, 55, 56],
  },
];

function mealText(meal: Meal): string {
  return meal
    .map((e) => {
      const name = typeof e.id === "number" ? `#${e.id} ${RECIPES[e.id].name}` : SNACKS[e.id].name;
      return e.left ? `Leftover ${name}` : name;
    })
    .join("; ");
}

function recipeBlock(n: number): string[] {
  const rec = RECIPES[n];
  const tags = tagsFor(n);
  const meta = [`Serves ${rec.serves}`, rec.time, ...tags.map((t) => `[${t}]`)].join(" · ");
  const lines = [`### ${n}. ${rec.name}`, "", `*${meta}*`, ""];
  for (const ing of rec.ingredients) lines.push(`- ${ing}`);
  lines.push("");
  rec.steps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
  if (rec.tip) lines.push("", `> **Tip:** ${rec.tip}`);
  if (rec.fluid) lines.push("", "> **Eat alone:** the handout limits fluids with meals to about 4 oz.");
  lines.push("");
  return lines;
}

/** Renders the whole plan (recipes, snacks and the three weeks) as a markdown note. */
export function renderMarkdown(): string {
  const out: string[] = [];
  out.push(`# ${MARKDOWN_TITLE}`, "");
  out.push(
    "A three-week plan of 36 recipes, plus 20 Indian, Italian, German and South American recipes (#37-56) that are not scheduled in the three weeks, all built only from foods on the Phase II handout (`cholesterol-lowering-diet-phase-ii.md`). It is also available as a phone app. Review the plan with a doctor or registered dietitian before relying on it.",
    "",
  );

  out.push("## How these were built", "");
  out.push(
    "- **Proteins:** chicken, fish and turkey only. No pork, and red meat is limited to 2 steaks per month.",
    "- **No dairy:** yogurt does not agree with you, so there is no yogurt, cheese, milk or butter anywhere in the plan.",
    "- **Coconut oil instead of butter:** wherever a fat is called for, the recipes use coconut oil (or cold-pressed olive oil). The handout names only vegetable and olive oil, so coconut oil is your substitution and it counts toward the same 1-2 times per week oil limit. Most recipes are oil-free.",
    "- **Eggs:** fine and unlimited, since you have hens.",
    "- **Mexican-leaning:** lettuce, cabbage and collard leaves stand in for tortillas.",
    "- **Quick dishes:** tagged **[Quick]**, about 20 minutes or less.",
    "- **Chip swaps:** you eat a lot of corn and potato chips. #31-36 are the replacements. Corn chips and potato chips are not on the handout.",
    "- **Indian, Italian, German and South American:** #37-56 are swap-in dinners. Mix them into any week in place of a dinner, keeping the weekly limits below. Beef dishes are converted to chicken or turkey, and pasta, bread and cheese are replaced with vegetables.",
    "- **Popcorn:** it is on the plan. It sits in the 12-21% carb tier, so limit it to 2-3 times per week.",
    "- **Exclusions:** no processed grains, flour, sugar, sugar substitutes, canola oil, peanuts or pork.",
    "- **Soups and chili:** the handout limits fluids with meals to about 4 oz, so these are tagged **[Eat alone]**. Skip other drinks around them.",
    "- **Seasonings:** plain sea salt, pepper, dried and fresh herbs and dry spices. Check anything pre-mixed for sugar or flour.",
    "- **Chiles and citrus:** chiles are not listed on the handout, so for strictly on-list heat use bell peppers and chili powder. Lemon and lime juice are fine as long as they are pure juice with no additives (no preservatives or sweeteners), or squeezed fresh.",
    "- **Vinegar:** raw apple cider vinegar, which the handout allows.",
    "",
  );

  out.push("## Weekly limits at a glance", "", "| Category | Limit |", "| --- | --- |");
  for (const f of Object.values(FLAG_LABEL)) out.push(`| ${f.label} | ${f.rule} |`);
  out.push("| Red meat | 2 steaks per month |", "| Dairy | Skipped on purpose |", "");

  for (const section of SECTIONS) {
    out.push(`## ${section.title}`, "");
    if (section.note) out.push(section.note, "");
    for (const n of section.ids) out.push(...recipeBlock(n));
  }

  const quick = Object.keys(RECIPES)
    .map(Number)
    .filter((n) => RECIPES[n].quick);
  out.push("## Quick dishes at a glance", "", "| # | Dish | Time |", "| --- | --- | --- |");
  for (const n of quick) out.push(`| ${n} | ${RECIPES[n].name} | ${RECIPES[n].time} |`);
  out.push("");

  out.push("## Snacks", "");
  for (const s of Object.values(SNACKS)) out.push(`- ${s.name}`);
  out.push("");

  out.push("## The three-week plan", "");
  out.push(
    "Week 3 ends on Saturday, and the next Sunday starts Week 1 again. Repeated meals are deliberate. Leftovers are marked.",
    "",
  );
  WEEKS.forEach((week, wi) => {
    out.push(`### Week ${wi + 1}`, "", `| Day | ${SLOTS.map((s) => s.label).join(" | ")} |`, `| --- | ${SLOTS.map(() => "---").join(" | ")} |`);
    for (const d of week) {
      out.push(`| ${d.name} | ${SLOTS.map((s) => mealText(d[s.key])).join(" | ")} |`);
    }
    out.push("");
  });

  out.push(
    "## Where the rest lives",
    "",
    "The shopping lists (grouped in Publix order), the weekly prep and batch-cook guide, ten Publix grab-and-go meals and the limited-food checks are in the Phase II meal plan app (`phase-ii-plan`).",
    "",
  );
  return out.join("\n");
}
