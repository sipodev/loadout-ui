const canvas = document.createElement("canvas").getContext("2d", { willReadFrequently: true });

/** Reads any CSS colour, including oklch and var(), as the sRGB the screen shows. */
function luminance(color: string): number {
  if (!canvas) throw new Error("No 2D canvas");
  const probe = document.body.appendChild(document.createElement("i"));
  probe.style.color = color;
  canvas.fillStyle = getComputedStyle(probe).color;
  probe.remove();
  canvas.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0] = [...canvas.getImageData(0, 0, 1, 1).data].map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two theme tokens. */
function tokenContrast(a: string, b: string): number {
  const first = luminance(`var(--ui-${a})`);
  const second = luminance(`var(--ui-${b})`);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

const TEXT = 4.5;
const SHAPE = 3;

const pairs = [
  ["foreground", "background", TEXT],
  ["muted-foreground", "background", TEXT],
  ["surface-foreground", "surface", TEXT],
  ["muted-foreground", "surface", TEXT],
  ["foreground", "input-background", TEXT],
  ["muted-foreground", "input-background", TEXT],
  ["foreground", "muted", TEXT],
  ["surface-foreground", "muted", TEXT],
  ["primary-foreground", "primary", TEXT],
  ["primary-foreground", "primary-hover", TEXT],
  ["secondary-foreground", "secondary", TEXT],
  ["secondary-foreground", "secondary-hover", TEXT],
  ["destructive-foreground", "destructive", TEXT],
  ["destructive-foreground", "destructive-hover", TEXT],
  ["destructive-text", "background", TEXT],
  ["destructive-text", "surface", TEXT],
  ["destructive-text", "input-background", TEXT],
  ["ring", "background", SHAPE],
  ["ring", "surface", SHAPE],
  ["input", "background", SHAPE],
  ["input", "surface", SHAPE],
] as const;

/** The pairs of theme tokens on the page now that people couldn't tell apart. */
export const contrastFailures = () =>
  pairs
    .map(([a, b, minimum]) => ({ pair: `${a} on ${b}`, ratio: tokenContrast(a, b), minimum }))
    .filter(({ ratio, minimum }) => ratio < minimum);
