// Writes the plan (recipes, snacks, three weeks) as a markdown note.
// Usage: npm run export:md -- "<path to a .md file>"
import { build } from "esbuild";
import { mkdirSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const target = process.argv[2];
if (!target || !target.endsWith(".md")) {
  console.error('Usage: npm run export:md -- "<path to a .md file>"');
  process.exit(1);
}

mkdirSync("node_modules/.tmp", { recursive: true });
const outfile = "node_modules/.tmp/markdown.mjs";
await build({
  entryPoints: ["src/lib/markdown.ts"],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile,
  logLevel: "warning",
});

const { renderMarkdown } = await import(pathToFileURL(`${process.cwd()}/${outfile}`).href);
writeFileSync(target, renderMarkdown());
console.log(`Wrote ${target}`);
