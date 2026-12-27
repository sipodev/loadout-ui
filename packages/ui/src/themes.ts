/**
 * The themes that ship with the library, for building a theme picker.
 * Each theme has its own palettes. The first one is its default and needs no data-palette.
 */
export const themes = [
  {
    id: "basic",
    label: "Basic",
    palettes: [
      { id: "blue", label: "Blue" },
      { id: "amber", label: "Amber" },
      { id: "cyan", label: "Cyan" },
      { id: "emerald", label: "Emerald" },
      { id: "indigo", label: "Indigo" },
    ],
  },
  {
    id: "retro",
    label: "Retro game",
    palettes: [
      { id: "console", label: "Console" },
      { id: "handheld", label: "Handheld" },
      { id: "overworld", label: "Overworld" },
      { id: "cga", label: "CGA" },
      { id: "arcade", label: "Arcade" },
    ],
  },
  {
    id: "terminal",
    label: "Terminal",
    palettes: [
      { id: "amber", label: "Amber" },
      { id: "green", label: "Green" },
      { id: "white", label: "White" },
      { id: "plasma", label: "Plasma" },
      { id: "dos", label: "DOS" },
    ],
  },
] as const;

export type Theme = (typeof themes)[number];
export type ThemeId = Theme["id"];
export type PaletteId<T extends ThemeId = ThemeId> = Extract<
  Theme,
  { id: T }
>["palettes"][number]["id"];
