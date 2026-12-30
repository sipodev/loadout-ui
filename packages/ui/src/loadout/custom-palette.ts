import type { Mode, ThemeId } from "../themes";
import { contrast, hexToOklch, type Oklch, oklchToHex, readableOn } from "./color";

/** WCAG AA: text, and shapes such as a button or a focus ring. */
const text = 4.5;
const shape = 3;

type Tones = Record<string, readonly [lightness: number, chroma: number]>;

/** The lightness and chroma of the amber Terminal palette, which its other palettes share. */
const terminalTones: Record<Mode, Tones> = {
  dark: {
    background: [0.183, 0.017],
    surface: [0.207, 0.022],
    secondary: [0.254, 0.032],
    "secondary-hover": [0.306, 0.041],
    muted: [0.266, 0.038],
    border: [0.516, 0.093],
    input: [0.611, 0.109],
    foreground: [0.763, 0.146],
    "secondary-foreground": [0.8, 0.145],
    "muted-foreground": [0.677, 0.121],
  },
  light: {
    background: [0.96, 0.021],
    surface: [0.985, 0.009],
    secondary: [0.91, 0.038],
    "secondary-hover": [0.87, 0.052],
    muted: [0.92, 0.032],
    border: [0.72, 0.076],
    input: [0.56, 0.095],
    foreground: [0.38, 0.081],
    "secondary-foreground": [0.35, 0.076],
    "muted-foreground": [0.48, 0.09],
  },
};
const terminalChroma = 0.142;

/** What a custom colour is placed on in the other themes, and the texts to choose from on it. */
const fixed = {
  basic: {
    light: { background: "#ffffff", surface: "#ffffff", ink: "#081226", paper: "#ffffff" },
    dark: {
      background: oklchToHex({ l: 0.185, c: 0.03, h: 263 }),
      surface: oklchToHex({ l: 0.225, c: 0.034, h: 263 }),
      ink: oklchToHex({ l: 0.185, c: 0.03, h: 263 }),
      paper: "#ffffff",
    },
  },
  retro: {
    light: {
      background: oklchToHex({ l: 0.92, c: 0.04, h: 293 }),
      surface: oklchToHex({ l: 0.975, c: 0.014, h: 295 }),
      ink: oklchToHex({ l: 0.241, c: 0.088, h: 282.1 }),
      paper: "#ffffff",
    },
    dark: {
      background: oklchToHex({ l: 0.241, c: 0.088, h: 282.1 }),
      surface: oklchToHex({ l: 0.352, c: 0.121, h: 278.8 }),
      ink: oklchToHex({ l: 0.241, c: 0.088, h: 282.1 }),
      paper: "#ffffff",
    },
  },
} as const;

/** Grey backgrounds in Basic, with a hint of the main colour. */
const basicTones: Record<Mode, Tones> = {
  light: { secondary: [0.957, 0.018], "secondary-hover": [0.921, 0.028], muted: [0.97, 0.014] },
  dark: { secondary: [0.3, 0.04], "secondary-hover": [0.35, 0.045], muted: [0.27, 0.04] },
};

/** Terminal is a single colour on black or paper, so all of it follows the main colour. */
function terminalColors(main: Oklch, mode: Mode) {
  // A grey gives grey neutrals, and a vivid colour doesn't make them brighter than the theme's own.
  const strength = Math.min(1.15, main.c / terminalChroma);
  const tones = terminalTones[mode];
  const tone = (name: string): Oklch => {
    const [l, c] = tones[name] ?? [0, 0];
    return { l, c: c * strength, h: main.h };
  };
  const colors: Record<string, string> = {};
  for (const name of Object.keys(tones)) colors[name] = oklchToHex(tone(name));

  // Hues differ in how bright they look at the same lightness, so check each one on its background.
  const direction = mode === "dark" ? "lighter" : "darker";
  const check = (name: string, on: readonly string[], ratio: number) => {
    const backgrounds = on.map((background) => colors[background] ?? "#000000");
    colors[name] = readableOn(tone(name), backgrounds, ratio, direction);
  };
  check("foreground", ["background", "surface", "muted"], text);
  check("muted-foreground", ["background", "surface"], text);
  check("secondary-foreground", ["secondary", "secondary-hover"], text);
  check("input", ["background", "surface"], shape);

  const page = colors["background"] ?? "#000000";
  const surface = colors["surface"] ?? "#000000";
  return {
    colors: {
      ...colors,
      "surface-foreground": colors["foreground"] ?? "#000000",
      "input-background": mode === "dark" ? page : surface,
    },
    on: {
      background: page,
      surface,
      ink: oklchToHex({ l: 0.183, c: 0.017 * strength, h: main.h }),
      paper: oklchToHex({ l: 0.985, c: 0.009 * strength, h: main.h }),
    },
  };
}

function themeColors(theme: ThemeId, main: Oklch, mode: Mode) {
  if (theme === "terminal") return terminalColors(main, mode);
  const colors: Record<string, string> = {};
  if (theme === "basic") {
    const strength = Math.min(1, main.c / 0.15);
    for (const [name, [l, c]] of Object.entries(basicTones[mode])) {
      colors[name] = oklchToHex({ l, c: c * strength, h: main.h });
    }
  }
  return { colors, on: fixed[theme][mode] };
}

export interface CustomPalette {
  /** The theme's tokens that change. */
  variables: Record<`--ui-${string}`, string>;
  /** Whether the colour itself had to change, because people couldn't have read the page. */
  adjusted: boolean;
}

/** Makes a palette from one main colour, with enough contrast for WCAG AA whatever the colour is. */
export function customPalette(theme: ThemeId, mode: Mode, color: string): CustomPalette {
  const main = hexToOklch(color);
  const dark = mode === "dark";
  const { colors, on } = themeColors(theme, main, mode);

  const primary = readableOn(main, [on.background, on.surface], shape, dark ? "lighter" : "darker");
  const label = [on.ink, on.paper, "#000000", "#ffffff"].find(
    (option) => contrast(option, primary) >= text,
  );
  const foreground = label ?? "#ffffff";

  // Hover moves away from the label if it can, so the label only gets easier to read.
  const { l, c, h } = hexToOklch(primary);
  const step = contrast(foreground, "#000000") > contrast(foreground, "#ffffff") ? -0.065 : 0.065;
  const hover = [step, -step]
    .map((change) => oklchToHex({ l: l + change, c, h }))
    .find((option) => option !== primary && contrast(foreground, option) >= text);

  const variables: CustomPalette["variables"] = {
    "--ui-primary": primary,
    "--ui-primary-foreground": foreground,
    "--ui-primary-hover": hover ?? primary,
    "--ui-ring": primary,
  };
  for (const [name, value] of Object.entries(colors)) variables[`--ui-${name}`] = value;
  if (theme === "terminal") {
    // The theme's own glow, 50% strong in dark and 35% in light.
    variables["--ui-focus-glow"] = `0 0 14px 1px ${primary}${dark ? "80" : "59"}`;
  }
  return { variables, adjusted: primary !== color.toLowerCase() };
}
