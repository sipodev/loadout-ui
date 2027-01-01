import { fonts, type Loadout } from "./options";
import { fontsOf, loadoutVariables } from "./variables";

/**
 * A style sheet with the theme, the fonts and everything the loadout changes. Import it right after
 * Tailwind.
 */
export function loadoutStyleSheet(loadout: Loadout): string {
  const { theme, textSize } = loadout;
  const fontImports = fontsOf(loadout).flatMap((id) =>
    fonts[id].weights.map((weight) => `@import "${fonts[id].package}/${weight}.css";`),
  );
  const variables = Object.entries(loadoutVariables(loadout)).map(
    ([name, value]) => `  ${name}: ${value};`,
  );
  return `@import "loadoutui/core.css";
@import "loadoutui/themes/${theme}.css";
${fontImports.join("\n")}

:root[data-theme="${theme}"] {
  font-size: ${textSize}%;
${variables.join("\n")}

  /* New Next.js projects, among others, take the page's colours from these two. */
  --background: var(--ui-background);
  --foreground: var(--ui-foreground);
}

:root[data-theme="${theme}"] body {
  background-color: var(--ui-background);
  color: var(--ui-foreground);
  font-family: var(--ui-font-body);
}
`;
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
