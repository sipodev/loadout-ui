import type { CSSProperties } from "react";
import { fonts, type Loadout, loadoutVariables } from "loadoutui/loadout";

/** What to put on an element so that everything in it wears a loadout. */
export interface Scope {
  attributes: { "data-theme": string; "data-palette": string; "data-mode": string };
  style: CSSProperties & Record<`--${string}`, string>;
}

const attributesOf = ({ theme, palette, mode }: Loadout): Scope["attributes"] => ({
  "data-theme": theme,
  "data-palette": palette,
  "data-mode": mode,
});

const textScale = { xs: 0.75, sm: 0.875, base: 1, lg: 1.125, xl: 1.25 };

/**
 * A loadout on one part of the page. In a project, the text size is the font size of the html
 * element. Here it changes the sizes inside the element, so the rest of the page stays as it is.
 */
export function scopeOf(loadout: Loadout, zoom = 1): Scope {
  const scale = (loadout.textSize / 100) * zoom;
  const variables = loadoutVariables(loadout);
  const style: Scope["style"] = {
    ...variables,
    "--ui-display-scale": String(Number(variables["--ui-display-scale"]) * scale),
    "--ui-control-scale": String(Number(variables["--ui-control-scale"]) * scale),
    "--spacing": `${0.25 * scale}rem`,
  };
  for (const [name, size] of Object.entries(textScale)) {
    style[`--text-${name}`] = `${size * scale}rem`;
  }
  return { attributes: attributesOf(loadout), style };
}

/**
 * The page around the rig. It has the loadout's colours and corners, but the theme's own fonts in
 * one size, so the slots stay in place whatever someone equips.
 */
export function pageScopeOf(loadout: Loadout): Scope {
  const style: Scope["style"] = {};
  for (const [name, value] of Object.entries(loadoutVariables(loadout))) {
    if (!/font|-weight$|-scale$/.test(name)) style[name as `--${string}`] = value;
  }
  return {
    attributes: attributesOf(loadout),
    style: {
      ...style,
      "--ui-font-control": "var(--ui-font-body)",
      "--ui-control-weight": "500",
      "--ui-control-tracking": "0",
      "--ui-control-scale": "1",
    },
  };
}

/** The style for text in a loadout's title font. */
export function titleStyle({ titleFont }: Loadout, size: string): CSSProperties {
  const { name, fallback, titleWeight, titleScale } = fonts[titleFont];
  return {
    fontFamily: `"${name}", ${fallback}`,
    fontWeight: titleWeight,
    fontSize: `calc(${size} * ${titleScale})`,
  };
}

const applied = new WeakMap<HTMLElement, string[]>();

/** Puts a scope on an element React doesn't render, such as the html element or a popup. */
export function wear(element: HTMLElement, { attributes, style }: Scope): void {
  takeOff(element);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  for (const [name, value] of Object.entries(style)) element.style.setProperty(name, String(value));
  applied.set(element, Object.keys(style));
}

export function takeOff(element: HTMLElement): void {
  for (const name of applied.get(element) ?? []) element.style.removeProperty(name);
  for (const name of ["data-theme", "data-palette", "data-mode"]) element.removeAttribute(name);
}
