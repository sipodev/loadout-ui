import { type Mode, type PaletteId, type ThemeId, themes } from "../themes";

/** A font from Fontsource, and how to set it so that every font looks right at the same size. */
interface FontSettings {
  name: string;
  /** The npm package. */
  package: string;
  /** The weights the themes use. */
  weights: readonly number[];
  fallback: string;
  titleWeight: number;
  buttonWeight: number;
  /** Evens out fonts that draw large or small for their size. */
  titleScale: number;
  buttonScale: number;
}

const sans = "ui-sans-serif, system-ui, sans-serif";
const serif = "ui-serif, Georgia, serif";
const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";

const font = (
  name: string,
  slug: string,
  fallback: string,
  weights: readonly [regular: number, ...rest: number[]],
  { titleScale = 1, buttonScale = 1 } = {},
): FontSettings => {
  const boldest = weights.at(-1) ?? weights[0];
  return {
    name,
    package: `@fontsource/${slug}`,
    weights,
    fallback,
    titleWeight: boldest,
    buttonWeight: boldest,
    titleScale,
    buttonScale,
  };
};

export const fonts = {
  figtree: font("Figtree", "figtree", sans, [400, 500, 600]),
  inter: font("Inter", "inter", sans, [400, 500, 600]),
  "dm-sans": font("DM Sans", "dm-sans", sans, [400, 500, 600]),
  geist: font("Geist", "geist", sans, [400, 500, 600]),
  "ibm-plex-sans": font("IBM Plex Sans", "ibm-plex-sans", sans, [400, 500, 600]),
  fraunces: font("Fraunces", "fraunces", serif, [400, 600]),
  "source-serif-4": font("Source Serif 4", "source-serif-4", serif, [400, 600]),

  "pixelify-sans": font("Pixelify Sans", "pixelify-sans", sans, [400]),
  "press-start-2p": font("Press Start 2P", "press-start-2p", sans, [400], {
    titleScale: 0.62,
    buttonScale: 0.72,
  }),
  silkscreen: font("Silkscreen", "silkscreen", sans, [400], {
    titleScale: 0.85,
    buttonScale: 0.95,
  }),
  "jersey-10": font("Jersey 10", "jersey-10", sans, [400], { titleScale: 1.3, buttonScale: 1.4 }),
  tiny5: font("Tiny5", "tiny5", sans, [400], { titleScale: 1.1, buttonScale: 1.25 }),
  "space-grotesk": font("Space Grotesk", "space-grotesk", sans, [400, 500]),
  "chakra-petch": font("Chakra Petch", "chakra-petch", sans, [400, 500]),
  "exo-2": font("Exo 2", "exo-2", sans, [400, 500]),
  dotgothic16: font("DotGothic16", "dotgothic16", sans, [400]),

  "ibm-plex-mono": font("IBM Plex Mono", "ibm-plex-mono", mono, [400, 500]),
  "jetbrains-mono": font("JetBrains Mono", "jetbrains-mono", mono, [400, 500]),
  "fira-code": font("Fira Code", "fira-code", mono, [400, 500]),
  "space-mono": font("Space Mono", "space-mono", mono, [400, 700]),
  vt323: font("VT323", "vt323", mono, [400], { titleScale: 1.3 }),
  "share-tech-mono": font("Share Tech Mono", "share-tech-mono", mono, [400]),
} as const;

export type FontId = keyof typeof fonts;

export const iconPackages = [
  { id: "lucide", label: "Lucide", package: "lucide-react" },
  { id: "pixelarticons", label: "Pixelarticons", package: "pixelarticons" },
  { id: "carbon", label: "Carbon", package: "@carbon/icons-react" },
] as const;

export type IconPackageId = (typeof iconPackages)[number]["id"];

export const corners = [
  { id: "none", label: "None", radius: 0 },
  { id: "small", label: "Small", radius: 4 },
  { id: "medium", label: "Medium", radius: 8 },
  { id: "large", label: "Large", radius: 12 },
  { id: "full", label: "Full", radius: 24 },
] as const;

export type CornersId = (typeof corners)[number]["id"];

/** Text sizes as a percentage of the browser's own. Spacing follows, because it's set in rem. */
export const textSizes = [87.5, 93.75, 100, 112.5, 125] as const;

export type TextSize = (typeof textSizes)[number];

/**
 * What each theme offers, its own choice first. Codes store a place in these lists and the ones
 * above, so only add to the end, and never remove or move anything.
 */
export const themeOptions: Record<
  ThemeId,
  {
    titleFonts: readonly [FontId, ...FontId[]];
    baseFonts: readonly [FontId, ...FontId[]];
    /** The first of `corners` that suit this theme. */
    corners: readonly CornersId[];
    /** What the theme has until someone changes it. */
    defaultCorners: CornersId;
    defaultIcons: IconPackageId;
  }
> = {
  basic: {
    titleFonts: ["figtree", "inter", "dm-sans", "fraunces", "source-serif-4"],
    baseFonts: ["figtree", "inter", "dm-sans", "geist", "ibm-plex-sans"],
    corners: ["none", "small", "medium", "large", "full"],
    defaultCorners: "medium",
    defaultIcons: "lucide",
  },
  retro: {
    titleFonts: ["pixelify-sans", "press-start-2p", "silkscreen", "jersey-10", "tiny5"],
    baseFonts: ["space-grotesk", "chakra-petch", "exo-2", "dotgothic16"],
    corners: ["none", "small", "medium"],
    defaultCorners: "none",
    defaultIcons: "pixelarticons",
  },
  terminal: {
    titleFonts: ["ibm-plex-mono", "vt323", "jetbrains-mono", "space-mono", "share-tech-mono"],
    baseFonts: ["ibm-plex-mono", "jetbrains-mono", "fira-code", "space-mono"],
    corners: ["none", "small", "medium"],
    defaultCorners: "none",
    defaultIcons: "carbon",
  },
};

/** Everything someone can choose about how the components look. */
export interface Loadout {
  theme: ThemeId;
  /** One of the theme's palettes, or "custom" for a palette made from `color`. */
  palette: PaletteId | "custom";
  /** The main colour of a custom palette, as #rrggbb. */
  color?: string;
  mode: Mode;
  titleFont: FontId;
  baseFont: FontId;
  icons: IconPackageId;
  corners: CornersId;
  textSize: TextSize;
}

/** A theme as it comes, before anyone changes it. */
export function defaultLoadout(theme: ThemeId = "basic"): Loadout {
  const options = themeOptions[theme];
  const palette = palettesOf(theme)[0] ?? themes[0].palettes[0];
  return {
    theme,
    palette: palette.id,
    mode: palette.mode,
    titleFont: options.titleFonts[0],
    baseFont: options.baseFonts[0],
    icons: options.defaultIcons,
    corners: options.defaultCorners,
    textSize: 100,
  };
}

export function palettesOf(
  theme: ThemeId,
): readonly { id: PaletteId; label: string; mode: Mode }[] {
  return themes.find(({ id }) => id === theme)?.palettes ?? [];
}

/** Whether every choice is one its theme offers. */
export function isLoadout(value: Loadout): boolean {
  const options = Object.hasOwn(themeOptions, value.theme) ? themeOptions[value.theme] : undefined;
  if (!options) return false;
  const paletteExists =
    value.palette === "custom"
      ? /^#[0-9a-f]{6}$/.test(value.color ?? "")
      : palettesOf(value.theme).some(({ id }) => id === value.palette);
  return (
    paletteExists &&
    (value.mode === "light" || value.mode === "dark") &&
    options.titleFonts.includes(value.titleFont) &&
    options.baseFonts.includes(value.baseFont) &&
    iconPackages.some(({ id }) => id === value.icons) &&
    options.corners.includes(value.corners) &&
    textSizes.includes(value.textSize)
  );
}
