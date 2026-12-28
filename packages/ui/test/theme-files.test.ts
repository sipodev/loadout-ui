import { describe, expect, it } from "vitest";

import { tokenContrast } from "./contrast";
import { applyLook, looks } from "./themes";
import { themes } from "../src/themes";

const files = import.meta.glob<string>("../src/styles/themes/*.css", {
  query: "?raw",
  import: "default",
  eager: true,
});

function cssOf(theme: string): string {
  const css = files[`../src/styles/themes/${theme}.css`];
  if (css === undefined) throw new Error(`src/styles/themes/${theme}.css is missing`);
  return css;
}

/** Names of the tokens set by the rule with this selector. */
function tokensIn(css: string, selector: string): string[] {
  const start = css.indexOf(`${selector} {`);
  expect(start, `no rule for ${selector}`).toBeGreaterThanOrEqual(0);
  const rule = css.slice(start, css.indexOf("\n}", start));
  return [...rule.matchAll(/^\s*--ui-([\w-]+):/gm)].map((match) => match[1] ?? "").toSorted();
}

const tokensOf = (theme: string) => tokensIn(cssOf(theme), `[data-theme="${theme}"]`);

/** The value of every token on the page now. */
function colours() {
  const style = getComputedStyle(document.documentElement);
  return tokensOf("basic").map((token) => style.getPropertyValue(`--ui-${token}`));
}

describe("theme files", () => {
  it("lists every theme file in themes.ts", () => {
    const listed = themes.map((theme) => `../src/styles/themes/${theme.id}.css`).toSorted();
    expect(Object.keys(files).toSorted()).toEqual(listed);
  });

  it.each(themes)("$id sets the same tokens as basic", ({ id }) => {
    expect(tokensOf(id)).toEqual(tokensOf("basic"));
  });

  it.each(themes)("$id palettes only change tokens the theme has", ({ id, palettes }) => {
    const known = new Set(tokensOf(id));
    for (const palette of palettes.slice(1)) {
      const tokens = tokensIn(cssOf(id), `[data-theme="${id}"][data-palette="${palette.id}"]`);
      expect(tokens.length).toBeGreaterThan(0);
      expect(tokens.filter((token) => !known.has(token))).toEqual([]);
    }
  });

  it.each(looks)("$theme $palette has its own $mode colours", (look) => {
    applyLook(look);
    expect(getComputedStyle(document.documentElement).colorScheme).toBe(look.mode);

    const ownMode = themes
      .find(({ id }) => id === look.theme)
      ?.palettes.find(({ id }) => id === look.palette)?.mode;
    const chosen = colours();
    delete document.documentElement.dataset.mode;
    if (look.mode === ownMode) expect(colours()).toEqual(chosen);
    else expect(colours()).not.toEqual(chosen);
  });

  it("uses basic in dark when the page sets only the mode", () => {
    applyLook({ theme: "basic", palette: "blue", mode: "dark" });
    const chosen = colours();
    delete document.documentElement.dataset.theme;
    delete document.documentElement.dataset.palette;
    expect(colours()).toEqual(chosen);
  });

  it("uses basic when the page sets no theme", () => {
    expect(getComputedStyle(document.documentElement).getPropertyValue("--ui-radius")).toBe("8px");
  });
});

const TEXT = 4.5;
const SHAPE = 3;

const pairs = [
  ["foreground", "background", TEXT],
  ["muted-foreground", "background", TEXT],
  ["surface-foreground", "surface", TEXT],
  ["muted-foreground", "surface", TEXT],
  ["foreground", "input-background", TEXT],
  ["muted-foreground", "input-background", TEXT],
  ["foreground", "muted", TEXT],
  ["surface-foreground", "muted", TEXT],
  ["primary-foreground", "primary", TEXT],
  ["primary-foreground", "primary-hover", TEXT],
  ["secondary-foreground", "secondary", TEXT],
  ["secondary-foreground", "secondary-hover", TEXT],
  ["destructive-foreground", "destructive", TEXT],
  ["destructive-foreground", "destructive-hover", TEXT],
  ["destructive-text", "background", TEXT],
  ["destructive-text", "surface", TEXT],
  ["destructive-text", "input-background", TEXT],
  ["ring", "background", SHAPE],
  ["ring", "surface", SHAPE],
  ["input", "background", SHAPE],
  ["input", "surface", SHAPE],
] as const;

describe("contrast", () => {
  it.each(looks)("$theme $palette $mode meets WCAG AA", (look) => {
    applyLook(look);
    const failures = pairs
      .map(([a, b, minimum]) => ({ pair: `${a} on ${b}`, ratio: tokenContrast(a, b), minimum }))
      .filter(({ ratio, minimum }) => ratio < minimum);
    expect(failures).toEqual([]);
  });
});
