/**
 * The themes that ship with the library, for building a theme picker.
 * Each theme has its own palettes. The first one is its default and needs no data-palette.
 * Every palette works in light and dark. Its `mode` is the one it has when the page sets no data-mode.
 */
export const themes = [
  {
    id: "basic",
    label: "Basic",
    palettes: [
      { id: "blue", label: "Blue", mode: "light" },
      { id: "amber", label: "Amber", mode: "light" },
      { id: "cyan", label: "Cyan", mode: "light" },
      { id: "emerald", label: "Emerald", mode: "light" },
      { id: "indigo", label: "Indigo", mode: "light" },
    ],
  },
  {
    id: "retro",
    label: "Retro game",
    palettes: [
      { id: "console", label: "Console", mode: "dark" },
      { id: "handheld", label: "Handheld", mode: "light" },
      { id: "overworld", label: "Overworld", mode: "light" },
      { id: "cga", label: "CGA", mode: "dark" },
      { id: "arcade", label: "Arcade", mode: "dark" },
    ],
  },
  {
    id: "terminal",
    label: "Terminal",
    palettes: [
      { id: "amber", label: "Amber", mode: "dark" },
      { id: "green", label: "Green", mode: "dark" },
      { id: "white", label: "White", mode: "dark" },
      { id: "plasma", label: "Plasma", mode: "dark" },
      { id: "dos", label: "DOS", mode: "dark" },
    ],
  },
] as const;

export type Theme = (typeof themes)[number];
export type ThemeId = Theme["id"];
export type Mode = "light" | "dark";
export type PaletteId<T extends ThemeId = ThemeId> = Extract<
  Theme,
  { id: T }
>["palettes"][number]["id"];
