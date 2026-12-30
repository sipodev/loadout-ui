import {
  corners,
  defaultLoadout,
  encodeLoadout,
  fonts,
  iconPackages,
  type Loadout,
  textSizes,
  themeOptions,
} from "loadoutui/loadout";
import { type Mode, type ThemeId, themes } from "loadoutui/themes";

export type GearSlot = "titleFont" | "baseFont" | "textSize" | "palette" | "icons" | "corners";

/** The six slots around the rig, from top to bottom on each side. */
export const gear: readonly { id: GearSlot; label: string; side: "left" | "right" }[] = [
  { id: "titleFont", label: "Title font", side: "left" },
  { id: "baseFont", label: "Base font", side: "left" },
  { id: "textSize", label: "Text size", side: "left" },
  { id: "palette", label: "Palette", side: "right" },
  { id: "icons", label: "Icons", side: "right" },
  { id: "corners", label: "Corners", side: "right" },
];

export const labelOfSlot = (slot: GearSlot) => gear.find(({ id }) => id === slot)?.label ?? "";

const firstOwnColor = "#7c3aed";

/** An item someone can equip in a slot. */
export interface Item {
  label: string;
  /** The loadout with this item equipped. */
  loadout: Loadout;
  equipped: boolean;
}

/** The items for a slot. A loadout keeps its own colour while it has another palette. */
export function itemsFor(slot: GearSlot, loadout: Loadout): Item[] {
  const options = themeOptions[loadout.theme];
  const item = (label: string, change: Partial<Loadout>): Item => ({
    label,
    loadout: { ...loadout, ...change },
    equipped: change[slot] === loadout[slot],
  });
  switch (slot) {
    case "titleFont":
      return options.titleFonts.map((id) => item(fonts[id].name, { titleFont: id }));
    case "baseFont":
      return options.baseFonts.map((id) => item(fonts[id].name, { baseFont: id }));
    case "textSize":
      return textSizes.map((size) => item(`${size}%`, { textSize: size }));
    case "palette":
      return [
        ...themeOf(loadout.theme).palettes.map(({ id, label }) => item(label, { palette: id })),
        item("Your own colour", { palette: "custom", color: loadout.color ?? firstOwnColor }),
      ];
    case "icons":
      return iconPackages.map(({ id, label }) => item(label, { icons: id }));
    case "corners":
      return corners
        .filter(({ id }) => options.corners.includes(id))
        .map(({ id, label }) => item(label, { corners: id }));
  }
}

export const equippedIn = (slot: GearSlot, loadout: Loadout) =>
  itemsFor(slot, loadout).find(({ equipped }) => equipped)?.label ?? "";

export const themeOf = (id: ThemeId) => themes.find((theme) => theme.id === id) ?? themes[0];

/** What a theme comes with, in light or dark. */
export const standardLoadout = (theme: ThemeId, mode: Mode): Loadout => ({
  ...defaultLoadout(theme),
  mode,
});

/** Changes the theme and takes its standard gear, but keeps the text size and an own colour. */
export function withTheme(loadout: Loadout, theme: ThemeId): Loadout {
  const { mode, textSize, palette, color } = loadout;
  return {
    ...standardLoadout(theme, mode),
    textSize,
    ...(palette === "custom" && { palette }),
    ...(color !== undefined && { color }),
  };
}

export const isSame = (a: Loadout, b: Loadout) => encodeLoadout(a) === encodeLoadout(b);

/** New gear in every slot, for the same theme and mode. */
export function randomLoadout(loadout: Loadout): Loadout {
  let next = loadout;
  do {
    for (const { id } of gear) {
      const items = itemsFor(id, next).filter(
        (item) => id !== "palette" || item.loadout.palette !== "custom",
      );
      next = items[Math.floor(Math.random() * items.length)]?.loadout ?? next;
    }
  } while (isSame(next, loadout));
  return next;
}
