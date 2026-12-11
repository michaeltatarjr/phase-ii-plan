import { describe, expect, it } from "vitest";
import { renderServiceWorker, versionFor } from "./pwa.ts";

const enc = (s: string) => new TextEncoder().encode(s);

describe("service worker generator", () => {
  it("derives a stable version regardless of file order", () => {
    const a = { path: "a.js", bytes: enc("one") };
    const b = { path: "b.css", bytes: enc("two") };
    expect(versionFor([a, b])).toBe(versionFor([b, a]));
    expect(versionFor([a, b])).toMatch(/^[0-9a-f]{12}$/);
  });

  it("changes version when content changes", () => {
    const before = versionFor([{ path: "a.js", bytes: enc("one") }]);
    const after = versionFor([{ path: "a.js", bytes: enc("two") }]);
    expect(before).not.toBe(after);
  });

  it("embeds the precache list and cache name", () => {
    const sw = renderServiceWorker(["./", "index.html", "assets/x.js"], "abc123");
    expect(sw).toContain('"abc123"');
    expect(sw).toContain('"assets/x.js"');
    expect(sw).toContain("skipWaiting");
    expect(sw).toContain("clients.claim");
  });

  it("is syntactically valid JavaScript", () => {
    const sw = renderServiceWorker(["./", "index.html"], "v1");
    expect(() => new Function(sw)).not.toThrow();
  });

  it("escapes hostile file names via JSON encoding", () => {
    const sw = renderServiceWorker(['x"];alert(1);//'], "v1");
    expect(() => new Function(sw)).not.toThrow();
    expect(sw).not.toContain('x"];alert(1)');
  });
});
