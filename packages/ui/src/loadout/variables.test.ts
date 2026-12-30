import { afterEach, describe, expect, it } from "vitest";

import { contrastFailures } from "../../test/contrast";
import { type Mode, themes } from "../themes";
import { customPalette } from "./custom-palette";
import { defaultLoadout, type Loadout } from "./options";
import { fontsOf, loadoutVariables } from "./variables";

const root = document.documentElement;

afterEach(() => root.removeAttribute("style"));

function show(loadout: Loadout) {
  root.dataset.theme = loadout.theme;
  root.dataset.mode = loadout.mode;
  delete root.dataset.palette;
  for (const [name, value] of Object.entries(loadoutVariables(loadout))) {
    root.style.setProperty(name, value);
  }
}

// Black, grey and white, then the hues at three strengths.
const colors = [
  "000000 808080 ffffff",
  "ff0000 ff8800 ffee00 88ff00 00ff44 00ffee 0088ff 0000ff 8800ff ff00ee ff0088",
  "7a1f1f 5c4a10 1f5c2a 134e5c 1f2a7a 5c1f6b",
  "f2c4c4 f2e6c4 c4f2cd c4e9f2 c9c4f2 f0c4f2",
].flatMap((row) => row.split(" ").map((color) => `#${color}`));

const looks = themes.flatMap(({ id }) =>
  (["light", "dark"] as const).map((mode: Mode) => ({ theme: id, mode })),
);

describe("a palette from one colour", () => {
  it.each(looks)("meets WCAG AA in $theme $mode, whatever the colour", ({ theme, mode }) => {
    for (const color of colors) {
      show({ ...defaultLoadout(theme), mode, palette: "custom", color });
      expect(contrastFailures(), color).toEqual([]);
    }
  });

  it("keeps a colour that is readable, and says so when it isn't", () => {
    const fine = customPalette("basic", "light", "#7c3aed");
    expect(fine.variables["--ui-primary"]).toBe("#7c3aed");
    expect(fine.adjusted).toBe(false);
    expect(customPalette("basic", "light", "#ffee00").adjusted).toBe(true);
  });
});

// The fallback fonts can differ, the font itself can't.
const firstFont = (list: string) => list.split(",")[0];

it.each(themes)("the $id theme's own loadout changes nothing about it", ({ id }) => {
  root.dataset.theme = id;
  delete root.dataset.palette;
  const style = getComputedStyle(root);
  for (const [name, value] of Object.entries(loadoutVariables(defaultLoadout(id)))) {
    expect(firstFont(style.getPropertyValue(name)), name).toBe(firstFont(value));
  }
});

it("lists each font once, with the pixel font on Retro game buttons", () => {
  expect(fontsOf(defaultLoadout("basic"))).toEqual(["figtree"]);
  expect(fontsOf(defaultLoadout("retro"))).toEqual(["pixelify-sans", "space-grotesk", "jersey-10"]);
  expect(fontsOf({ ...defaultLoadout("retro"), titleFont: "tiny5" })).toEqual([
    "tiny5",
    "space-grotesk",
  ]);
});
