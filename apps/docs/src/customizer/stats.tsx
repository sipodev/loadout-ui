import { useLayoutEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import { fontsOf, type Loadout } from "loadoutui/loadout";

import { fontBytes } from "./fonts";
import { scopeOf, wear } from "./scope";

const statPairs = [
  ["foreground", "background"],
  ["primary-foreground", "primary"],
] as const;

let canvas: CanvasRenderingContext2D | null | undefined;

/** How bright a CSS colour is, from 0 to 1. Drawing it turns any notation into red, green, blue. */
function luminance(color: string): number {
  canvas ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!canvas) return 0;
  canvas.fillStyle = color;
  canvas.fillRect(0, 0, 1, 1);
  const [red = 0, green = 0, blue = 0] = Array.from(
    canvas.getImageData(0, 0, 1, 1).data,
    (value) => (value <= 10 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4),
  );
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** The WCAG contrast ratio. */
function contrast(a: string, b: string): number {
  const [first, second] = [luminance(a), luminance(b)];
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

/** The contrast of pairs of a loadout's colours, read from a hidden element that wears it. */
export function useContrasts(loadout: Loadout, pairs: readonly (readonly [string, string])[]) {
  const ref = useRef<HTMLSpanElement>(null);
  const [contrasts, setContrasts] = useState<readonly number[]>([]);

  useLayoutEffect(() => {
    if (!ref.current) return;
    wear(ref.current, scopeOf(loadout));
    const styles = getComputedStyle(ref.current);
    const read = (name: string) => styles.getPropertyValue(`--ui-${name}`);
    setContrasts(pairs.map(([text, behind]) => ratio(contrast(read(text), read(behind)))));
  }, [loadout, pairs]);

  return [contrasts, <span key="probe" ref={ref} hidden />] as const;
}

const kilobytes = (loadout: Loadout) =>
  Math.round(fontsOf(loadout).reduce((sum, font) => sum + fontBytes[font], 0) / 1024);

const ratio = (value: number) => Number(value.toFixed(1));

function difference(now: number, before: number, more: string, less: string, unit = "") {
  const change = Number((now - before).toFixed(1));
  if (change === 0) return "same";
  return `${Math.abs(change)}${unit} ${change > 0 ? more : less}`;
}

/** Real numbers about the loadout, and what the item someone tries would change. */
export function Stats({
  loadout,
  shown,
  className,
}: {
  loadout: Loadout;
  /** The loadout on the rig, which is another one while someone tries an item. */
  shown: Loadout;
  className?: string;
}) {
  const [before, beforeProbe] = useContrasts(loadout, statPairs);
  const [now, nowProbe] = useContrasts(shown, statPairs);
  const trying = shown !== loadout;
  const contrastRow = (label: string, index: number) => ({
    label,
    value: `${(now[index] ?? 0).toFixed(1)}:1`,
    change: difference(now[index] ?? 0, before[index] ?? 0, "higher", "lower"),
  });
  const rows = [
    contrastRow("Text contrast", 0),
    contrastRow("Button contrast", 1),
    {
      label: "Font download",
      value: `${kilobytes(shown)} KB`,
      change: difference(kilobytes(shown), kilobytes(loadout), "more", "less", " KB"),
    },
  ];

  return (
    <section aria-label="Stats" className={clsx("flex flex-col gap-2 p-4", className)}>
      <h2 className="text-sm font-semibold">{trying ? "Stats with this item" : "Stats"}</h2>
      <dl className="flex flex-col gap-2 leading-tight">
        {rows.map(({ label, value, change }) => (
          <div key={label} className="max-lg:flex max-lg:justify-between">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="font-mono text-sm">
              {value}
              {trying && `, ${change}`}
            </dd>
          </div>
        ))}
      </dl>
      {beforeProbe}
      {nowProbe}
    </section>
  );
}
