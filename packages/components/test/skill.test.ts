import { themes } from "loadoutui/themes";
import { describe, expect, it } from "vitest";

const files = import.meta.glob<string>("../../ui/skills/loadout-ui/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});
const skill = Object.values(files).join("\n");

const modules = import.meta.glob<object>(
  ["../src/components/ui/*/index.ts", "../src/hooks/use-look.ts"],
  { eager: true },
);
/** What each file exports, by the path people import it from. */
const exported = new Map(
  Object.entries(modules).map(([path, module]) => [
    path.replace("../src/", "@/").replace(/(\/index)?\.ts$/, ""),
    Object.keys(module),
  ]),
);

describe("the skill for AI tools", () => {
  // Components draw Icon themselves.
  it.each([...exported.values()].flat().filter((name) => name !== "Icon"))(
    "explains %s",
    (name) => {
      expect(skill).toMatch(new RegExp(`\\b${name}\\b`));
    },
  );

  it("only imports what the components have", () => {
    const imports = [...skill.matchAll(/import \{([^}]+)\} from "(@\/[^"]+)"/g)];
    expect(imports.length).toBeGreaterThan(0);
    for (const [, names = "", path = ""] of imports)
      for (const name of names.split(",").map((part) => part.trim()))
        if (name) expect(exported.get(path), `${name} from ${path}`).toContain(name);
  });

  it.each(themes)("lists the palettes of $id in order", ({ id, palettes }) => {
    const row = skill.split("\n").find((line) => line.startsWith(`| \`${id}\``));
    expect(row).toContain(palettes.map((palette) => `\`${palette.id}\``).join(", "));
  });
});
