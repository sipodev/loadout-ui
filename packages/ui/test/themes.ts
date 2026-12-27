import { themes } from "../src/themes";

/** Every theme and palette combination, for test.each. */
export const looks = themes.flatMap((theme) =>
  theme.palettes.map((palette) => ({ theme: theme.id, palette: palette.id })),
);

export function applyLook({ theme, palette }: (typeof looks)[number]) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.palette = palette;
}
