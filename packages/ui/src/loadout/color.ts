/** A colour as lightness (0 to 1), chroma (0 is grey) and hue (degrees). */
export interface Oklch {
  l: number;
  c: number;
  h: number;
}

type Rgb = readonly [red: number, green: number, blue: number];

const toLinear = (value: number) =>
  value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
const toGamma = (value: number) =>
  value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055;

function linearRgb(hex: string): Rgb {
  const channel = (start: number) =>
    toLinear(Number.parseInt(hex.slice(start, start + 2), 16) / 255);
  return [channel(1), channel(3), channel(5)];
}

// The matrices are from Björn Ottosson's Oklab, https://bottosson.github.io/posts/oklab
export function hexToOklch(hex: string): Oklch {
  const [r, g, b] = linearRgb(hex);
  const long = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const medium = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const short = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const l = 0.2104542553 * long + 0.793617785 * medium - 0.0040720468 * short;
  const x = 1.9779984951 * long - 2.428592205 * medium + 0.4505937099 * short;
  const y = 0.0259040371 * long + 0.7827717662 * medium - 0.808675766 * short;
  return { l, c: Math.hypot(x, y), h: ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360 };
}

function oklchToLinearRgb({ l, c, h }: Oklch): Rgb {
  const x = c * Math.cos((h * Math.PI) / 180);
  const y = c * Math.sin((h * Math.PI) / 180);
  const long = (l + 0.3963377774 * x + 0.2158037573 * y) ** 3;
  const medium = (l - 0.1055613458 * x - 0.0638541728 * y) ** 3;
  const short = (l - 0.0894841775 * x - 1.291485548 * y) ** 3;
  return [
    4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * short,
    -1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * short,
    -0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * short,
  ];
}

const isShowable = (rgb: Rgb) => rgb.every((value) => value > -0.0005 && value < 1.0005);

const hexChannel = (value: number) =>
  Math.round(Math.min(1, Math.max(0, toGamma(value))) * 255)
    .toString(16)
    .padStart(2, "0");

/** The nearest colour a screen can show, found by lowering the chroma. */
export function oklchToHex(color: Oklch): string {
  const l = Math.min(1, Math.max(0, color.l));
  let rgb = oklchToLinearRgb({ ...color, l });
  if (!isShowable(rgb)) {
    let low = 0;
    let high = color.c;
    for (let step = 0; step < 16; step++) {
      const middle = (low + high) / 2;
      if (isShowable(oklchToLinearRgb({ ...color, l, c: middle }))) low = middle;
      else high = middle;
    }
    rgb = oklchToLinearRgb({ ...color, l, c: low });
  }
  return `#${rgb.map(hexChannel).join("")}`;
}

function luminance(hex: string): number {
  const [r, g, b] = linearRgb(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two #rrggbb colours. */
export function contrast(a: string, b: string): number {
  const first = luminance(a);
  const second = luminance(b);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

/** The colour, made lighter or darker until it reaches this contrast on every background. */
export function readableOn(
  color: Oklch,
  backgrounds: readonly string[],
  ratio: number,
  direction: "lighter" | "darker",
): string {
  const step = direction === "lighter" ? 0.01 : -0.01;
  for (let l = color.l; l > 0 && l < 1; l += step) {
    const hex = oklchToHex({ ...color, l });
    if (backgrounds.every((background) => contrast(hex, background) >= ratio)) return hex;
  }
  return direction === "lighter" ? "#ffffff" : "#000000";
}
