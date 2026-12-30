import { describe, expect, it } from "vitest";

import * as hookForm from "../src/hook-form";
import * as library from "../src/index";
import { themes } from "../src/themes";

const files = import.meta.glob<string>("../skills/loadout-ui/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

const skill = Object.values(files).join("\n");

describe("the skill for AI tools", () => {
  it.each([...Object.keys(library), ...Object.keys(hookForm)])("explains %s", (name) => {
    expect(skill).toMatch(new RegExp(`\\b${name}\\b`));
  });

  it("only imports what the library has", () => {
    const known = new Set([...Object.keys(library), ...Object.keys(hookForm), "themes"]);
    const imports = skill.matchAll(/import \{([^}]+)\} from "loadoutui[^"]*"/g);
    const names = [...imports].flatMap((match) => (match[1] ?? "").split(","));
    const imported = names.map((name) => name.trim()).filter(Boolean);
    expect(imported.length).toBeGreaterThan(0);
    expect(imported.filter((name) => !known.has(name))).toEqual([]);
  });

  it.each(themes)("lists the palettes of $id in order", ({ id, palettes }) => {
    const row = skill.split("\n").find((line) => line.startsWith(`| \`${id}\``));
    expect(row).toContain(palettes.map((palette) => `\`${palette.id}\``).join(", "));
  });
});
