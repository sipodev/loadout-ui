import { expect, it } from "vitest";

import { themes } from "../themes";
import { decodeLoadout, encodeLoadout } from "./code";
import {
  defaultLoadout,
  iconPackages,
  type Loadout,
  palettesOf,
  textSizes,
  themeOptions,
} from "./options";

const custom: Loadout = { ...defaultLoadout("retro"), palette: "custom", color: "#7c3aed" };

/** Every value of every option, one at a time, in every theme. */
const loadouts = themes.flatMap(({ id }): Loadout[] => {
  const start = defaultLoadout(id);
  const options = themeOptions[id];
  return [
    ...palettesOf(id).map((palette) => ({ ...start, palette: palette.id })),
    ...["#000000", "#ffffff", "#7c3aed"].map((color) => ({
      ...start,
      palette: "custom" as const,
      color,
    })),
    ...(["light", "dark"] as const).map((mode) => ({ ...start, mode })),
    ...options.titleFonts.map((titleFont) => ({ ...start, titleFont })),
    ...options.baseFonts.map((baseFont) => ({ ...start, baseFont })),
    ...iconPackages.map((icons) => ({ ...start, icons: icons.id })),
    ...options.corners.map((corners) => ({ ...start, corners })),
    ...textSizes.map((textSize) => ({ ...start, textSize })),
  ];
});

it("turns every choice into 10 characters and back", () => {
  for (const loadout of loadouts) {
    const code = encodeLoadout(loadout);
    expect(code).toMatch(/^[1-9A-HJ-NP-Za-km-z]{10}$/);
    expect(decodeLoadout(code)).toEqual(loadout);
  }
});

it("gives each loadout its own code", () => {
  const different = new Set(
    loadouts.map((loadout) => JSON.stringify(Object.entries(loadout).toSorted())),
  );
  expect(new Set(loadouts.map(encodeLoadout)).size).toBe(different.size);
});

it("ignores a colour the palette doesn't use", () => {
  const { palette } = defaultLoadout("retro");
  expect(encodeLoadout({ ...custom, palette })).toBe(encodeLoadout(defaultLoadout("retro")));
});

// These codes are in links and commands people have shared. If this fails, don't change the codes.
it("keeps reading codes people already have", () => {
  expect({
    basic: encodeLoadout(defaultLoadout("basic")),
    retro: encodeLoadout(defaultLoadout("retro")),
    terminal: encodeLoadout(defaultLoadout("terminal")),
    custom: encodeLoadout(custom),
  }).toEqual({
    basic: "curgSRryea",
    retro: "2jNWzRtJaY",
    terminal: "RAWk31UwnX",
    custom: "6H7gDoWCqg",
  });
});

it("refuses anything that isn't a code", () => {
  const code = encodeLoadout(custom);
  for (const wrong of [
    "",
    "1",
    "zzzzzzzzzz",
    "0000000000",
    `${code}1`,
    code.slice(1),
    "../../etc/",
  ]) {
    expect(decodeLoadout(wrong), wrong).toBeUndefined();
  }
});

it("notices nearly every typing mistake", () => {
  const code = encodeLoadout(custom);
  const mistakes = [...code].flatMap((right, place) =>
    [..."123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"]
      .filter((character) => character !== right)
      .map((character) => code.slice(0, place) + character + code.slice(place + 1)),
  );
  expect(mistakes.filter((mistake) => decodeLoadout(mistake)).length).toBeLessThan(3);
});

it("doesn't make a code for a choice the theme doesn't offer", () => {
  expect(() => encodeLoadout({ ...defaultLoadout("retro"), titleFont: "figtree" })).toThrow(
    RangeError,
  );
  expect(() => encodeLoadout({ ...custom, color: "red" })).toThrow(RangeError);
});
