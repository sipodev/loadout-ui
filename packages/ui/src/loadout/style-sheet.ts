import type { ThemeId } from "../themes";
import { defaultLoadout, type FontId, fonts, type Loadout } from "./options";
import { fontsOf, loadoutVariables } from "./variables";

/**
 * A style sheet with the themes, the fonts and everything the loadout changes. Import it right after
 * Tailwind. It has only the loadout's own theme, unless the app lets visitors pick from more.
 */
export function loadoutStyleSheet(
  loadout: Loadout,
  themes: readonly ThemeId[] = [loadout.theme],
): string {
  const { theme, textSize } = loadout;
  const themeImports = themes.map((id) => `@import "loadoutui/themes/${id}.css";`);
  const fontImports = fontsOfThemes(loadout, themes).flatMap((id) =>
    fonts[id].weights.map((weight) => `@import "${fonts[id].package}/${weight}.css";`),
  );
  const variables = Object.entries(loadoutVariables(loadout)).map(
    ([name, value]) => `  ${name}: ${value};`,
  );
  return `@import "loadoutui/core.css";
${themeImports.join("\n")}
${fontImports.join("\n")}

:root[data-theme="${theme}"] {
${variables.join("\n")}
}

:root {
  font-size: ${textSize}%;

  /* New Next.js projects, among others, take the page's colours from these two. */
  --background: var(--ui-background);
  --foreground: var(--ui-foreground);
}

:root[data-theme] body {
  background-color: var(--ui-background);
  color: var(--ui-foreground);
  font-family: var(--ui-font-body);
}
`;
}

/** The fonts of the loadout, and the ones the other themes come with. */
export function fontsOfThemes(loadout: Loadout, themes: readonly ThemeId[]): FontId[] {
  const others = themes.filter((id) => id !== loadout.theme).map((id) => defaultLoadout(id));
  return [...new Set([loadout, ...others].flatMap(fontsOf))];
}

/** The attributes for the html element. */
export function loadoutAttributes({ theme, palette, mode }: Loadout): Record<string, string> {
  return {
    "data-theme": theme,
    // A custom palette is in the style sheet, on top of the theme's first palette.
    ...(palette !== "custom" && { "data-palette": palette }),
    "data-mode": mode,
  };
}
