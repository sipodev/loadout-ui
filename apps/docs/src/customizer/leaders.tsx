import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";
import { clsx } from "clsx";

import { gear, type GearSlot } from "./gear";
import { type Leader, type Point, routeLeaders } from "./leader-lines";

/** The parts of the rig each slot changes. They get corner marks while the slot is open. */
const parts: Record<GearSlot, readonly string[]> = {
  titleFont: ["heading"],
  baseFont: ["body", "input"],
  textSize: ["text"],
  palette: ["primary", "badge", "progress"],
  icons: ["glyph", "input-icon"],
  corners: ["rig", "primary", "input"],
};

/** Where a slot's line ends, on the first of its parts. */
const endOf: Record<GearSlot, (box: Box) => Point> = {
  titleFont: ({ x, y, height }) => ({ x: x - 8, y: y + height / 2 }),
  baseFont: ({ x, y, height }) => ({ x: x - 8, y: y + height / 2 }),
  textSize: ({ x, y, height }) => ({ x: x + 14, y: y + height + 9 }),
  palette: ({ x, y, width, height }) => ({ x: x + width + 8, y: y + height / 2 }),
  icons: ({ x, y, width, height }) => ({ x: x + width + 4, y: y + height / 2 }),
  corners: ({ x, y, width, height }) => ({ x: x + width, y: y + height }),
};

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Drawing {
  lines: { id: GearSlot; points: Point[] }[];
  marks: Box[];
}

// Half a pixel keeps thin lines sharp.
const sharp = (value: number) => Math.floor(value) + 0.5;
const sharpPoint = ({ x, y }: Point): Point => ({ x: sharp(x), y: sharp(y) });

function measure(stage: HTMLElement, active: GearSlot, withLines: boolean): Drawing {
  const origin = stage.getBoundingClientRect();
  const boxOf = (selector: string): Box | undefined => {
    const box = stage.querySelector(selector)?.getBoundingClientRect();
    if (!box) return undefined;
    const { width, height } = box;
    return { x: box.x - origin.x, y: box.y - origin.y, width, height };
  };
  const partBox = (name: string | undefined) => boxOf(`[data-part="${name}"]`);

  const marks = parts[active].flatMap((name) => partBox(name) ?? []);
  const rig = partBox("rig");
  if (!withLines || !rig) return { lines: [], marks };

  const lines = (["left", "right"] as const).flatMap((side) => {
    const leaders = gear.flatMap(({ id, side: ownSide }): Leader<GearSlot>[] => {
      const slot = boxOf(`[data-slot="${id}"]`);
      const part = partBox(parts[id][0]);
      if (ownSide !== side || !slot || !part) return [];
      const from = {
        x: side === "left" ? slot.x + slot.width : slot.x,
        y: slot.y + slot.height / 2,
      };
      return [{ id, from, to: endOf[id](part) }];
    });
    const slotEdge = leaders[0]?.from.x ?? 0;
    return side === "left"
      ? routeLeaders(leaders, slotEdge, rig.x)
      : routeLeaders(leaders, slotEdge, rig.x + rig.width);
  });
  return { lines: lines.map(({ id, points }) => ({ id, points: points.map(sharpPoint) })), marks };
}

/** A small mark at each corner of a box. */
function cornerMarks(box: Box): string {
  const [left, top] = [sharp(box.x - 5), sharp(box.y - 5)];
  const [right, bottom] = [sharp(box.x + box.width + 4), sharp(box.y + box.height + 4)];
  return [
    `M${left} ${top + 7}V${top}H${left + 7}`,
    `M${right - 7} ${top}H${right}V${top + 7}`,
    `M${right} ${bottom - 7}V${bottom}H${right - 7}`,
    `M${left + 7} ${bottom}H${left}V${bottom - 7}`,
  ].join("");
}

/** The lines from the slots to the rig, and the marks around what the open slot changes. */
export function Leaders({
  stage,
  active,
  withLines,
  equipped,
}: {
  stage: RefObject<HTMLElement | null>;
  active: GearSlot;
  withLines: boolean;
  /** The slot whose item was equipped last, and a number that grows each time. */
  equipped: { slot: GearSlot; count: number } | undefined;
}) {
  const [drawing, setDrawing] = useState<Drawing>({ lines: [], marks: [] });
  const update = useRef(() => {});

  // On every render, because any change can move a part.
  useLayoutEffect(() => {
    update.current = () => {
      if (!stage.current) return;
      const next = measure(stage.current, active, withLines);
      setDrawing((now) => (JSON.stringify(now) === JSON.stringify(next) ? now : next));
    };
    update.current();
  });

  useEffect(() => {
    const run = () => update.current();
    const observer = new ResizeObserver(run);
    for (const element of stage.current?.querySelectorAll("[data-part], [data-slot]") ?? []) {
      observer.observe(element);
    }
    window.addEventListener("resize", run);
    document.fonts.addEventListener("loadingdone", run);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", run);
      document.fonts.removeEventListener("loadingdone", run);
    };
  });

  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      shapeRendering="crispEdges"
      className="pointer-events-none absolute inset-0 size-full overflow-visible text-foreground"
    >
      {/* The active line goes last, so it's on top. */}
      {drawing.lines
        .toSorted((a, b) => Number(a.id === active) - Number(b.id === active))
        .map(({ id, points }) => {
          const end = points.at(-1);
          const on = id === active;
          const redraw = equipped?.slot === id;
          return (
            <g
              key={id}
              data-leader={id}
              className={
                on
                  ? undefined
                  : "text-[color-mix(in_oklab,var(--ui-foreground)_45%,var(--ui-background))]"
              }
            >
              <polyline
                key={redraw ? equipped.count : 0}
                points={points.map(({ x, y }) => `${x},${y}`).join(" ")}
                pathLength={1}
                strokeWidth={on ? 2 : 1}
                className={clsx(redraw && "leader-draw")}
              />
              {end && (
                // The rim keeps the end visible on top of an edge or a shadow.
                <rect
                  x={end.x - 4}
                  y={end.y - 4}
                  width={8}
                  height={8}
                  fill="currentColor"
                  stroke="var(--ui-surface)"
                  strokeWidth={2}
                />
              )}
            </g>
          );
        })}
      {drawing.marks.map((box, index) => (
        <path key={index} d={cornerMarks(box)} strokeWidth={2} />
      ))}
    </svg>
  );
}
