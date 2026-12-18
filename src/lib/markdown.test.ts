import { describe, expect, it } from "vitest";
import { RECIPES } from "../data/recipes";
import { MARKDOWN_TITLE, renderMarkdown } from "./markdown";

describe("renderMarkdown", () => {
  const md = renderMarkdown();

  it("starts with the note title", () => {
    expect(md.startsWith(`# ${MARKDOWN_TITLE}\n`)).toBe(true);
  });

  it("includes every recipe exactly once", () => {
    for (const n of Object.keys(RECIPES).map(Number)) {
      const headings = md.split("\n").filter((l) => l.startsWith(`### ${n}. `));
      expect(headings, `recipe ${n}`).toHaveLength(1);
    }
  });

  it("includes all three weeks", () => {
    for (const w of [1, 2, 3]) expect(md).toContain(`### Week ${w}`);
  });

  it("contains no dairy, pork or peanut ingredients", () => {
    const recipes = md.split("## Breakfast")[1].split("## Quick dishes at a glance")[0];
    const ingredients = recipes
      .split("\n")
      .filter((l) => l.startsWith("- "))
      .join("\n")
      .toLowerCase()
      .replace(/butter lettuce/g, "")
      .replace(/\(no peanuts\)/g, "");
    expect(ingredients).not.toMatch(/\b(cheese|yogurt|milk|butter|bacon|pork|peanut)/);
  });
});
