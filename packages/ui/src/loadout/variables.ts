import { customPalette } from "./custom-palette";
import { corners, type FontId, fonts, type Loadout, themeOptions } from "./options";

type Variables = Record<`--ui-${string}`, string>;

const stackOf = (id: FontId) => `"${fonts[id].name}", ${fonts[id].fallback}`;

/**
 * The font on buttons, tabs and badges. It's the base font, except in Retro game: a pixel font the
 * theme picked for small text, until someone chooses another title font.
 */
export function buttonFont({ theme, titleFont, baseFont }: Loadout): FontId {
  if (theme !== "retro") return baseFont;
  return titleFont === themeOptions.retro.titleFonts[0] ? "jersey-10" : titleFont;
}

/** The fonts a loadout needs, each once. */
export function fontsOf(loadout: Loadout): FontId[] {
  return [...new Set([loadout.titleFont, loadout.baseFont, buttonFont(loadout)])];
}

/**
 * The tokens a loadout sets on top of its theme and palette. Put them on the element that has the
 * data-theme attribute. Text size isn't one of them: it's the font size of the html element.
 */
export function loadoutVariables(loadout: Loadout): Variables {
  return {
    ...fontAndShapeVariables(loadout),
    ...(loadout.palette === "custom" &&
      loadout.color !== undefined &&
      customPalette(loadout.theme, loadout.mode, loadout.color).variables),
  };
}

/** The ones that don't depend on the colours. */
export function fontAndShapeVariables(loadout: Loadout): Variables {
  const title = fonts[loadout.titleFont];
  const button = buttonFont(loadout);
  const radius = corners.find(({ id }) => id === loadout.corners)?.radius ?? 0;
  return {
    "--ui-font-display": stackOf(loadout.titleFont),
    "--ui-display-weight": String(title.titleWeight),
    "--ui-display-scale": String(title.titleScale),
    "--ui-font-body": stackOf(loadout.baseFont),
    "--ui-font-control": stackOf(button),
    "--ui-control-weight": String(fonts[button].buttonWeight),
    "--ui-control-scale": String(fonts[button].buttonScale),
    "--ui-radius": `${radius}px`,
  };
}
