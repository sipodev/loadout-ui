import { type ThemeId, themes as allThemes } from "../themes";
import { customPalette } from "./custom-palette";
import { defaultLoadout, type FontId, fonts, type Loadout } from "./options";
import { fontAndShapeVariables, fontsOf } from "./variables";

const rule = (selector: string, variables: Record<string, string>) =>
  `${selector} {
${Object.entries(variables)
  .map(([name, value]) => `  ${name}: ${value};`)
  .join("\n")}
}
`;

/**
 * A style sheet with the themes, the fonts and everything the loadout changes. Import it right after
 * Tailwind. It has only the loadout's own theme, unless the app lets visitors pick from more.
 */
export function loadoutStyleSheet(
  loadout: Loadout,
  themes: readonly ThemeId[] = [loadout.theme],
): string {
  const { theme, textSize } = loadout;
  // Always in the package's order. Basic also styles pages without a theme, so after another theme it
  // would win over that one.
  const themeImports = allThemes
    .filter(({ id }) => themes.includes(id))
    .map(({ id }) => `@import "loadoutui/themes/${id}.css";`);
  const fontImports = fontsOfThemes(loadout, themes).flatMap((id) =>
    fonts[id].weights.map((weight) => `@import "${fonts[id].package}/${weight}.css";`),
  );
  // The colours of a custom palette depend on the mode, and make way for a palette someone picks.
  const { color } = loadout;
  const ownColours =
    loadout.palette === "custom" && color !== undefined
      ? (["light", "dark"] as const)
          .map((mode) =>
            rule(
              `:root[data-theme="${theme}"][data-mode="${mode}"]:not([data-palette])`,
              customPalette(theme, mode, color).variables,
            ),
          )
          .join("\n")
      : "";
  return `@import "loadoutui/core.css";
${themeImports.join("\n")}
${fontImports.join("\n")}

${rule(`:root[data-theme="${theme}"]`, fontAndShapeVariables(loadout))}${ownColours && `\n${ownColours}`}
:root[data-theme] {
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
