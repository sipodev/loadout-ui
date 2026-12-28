import { themes } from "../src/themes";

/** Every theme and palette in light and dark, for test.each. */
export const looks = themes.flatMap((theme) =>
  theme.palettes.flatMap((palette) =>
    (["light", "dark"] as const).map((mode) => ({ theme: theme.id, palette: palette.id, mode })),
  ),
);

export function applyLook({ theme, palette, mode }: (typeof looks)[number]) {
  Object.assign(document.documentElement.dataset, { theme, palette, mode });
}
