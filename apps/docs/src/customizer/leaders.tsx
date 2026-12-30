import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";
import { clsx } from "clsx";

import { type Leader, type Point, routeLeaders } from "./leader-lines";

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** A line from a slot, which has a data-slot with this id. */
export interface LeaderSpec<Id extends string> {
  id: Id;
  side: "left" | "right";
  /** The data-part of what the slot changes. */
  part: string;
  /** Where the line ends, next to that part. */
  end: (box: Box) => Point;
}

interface Drawing<Id extends string> {
  lines: { id: Id; points: Point[] }[];
  marks: Box[];
}

const nearlyLevel = 6;

// Half a pixel keeps thin lines sharp.
const sharp = (value: number) => Math.floor(value) + 0.5;
const sharpPoint = ({ x, y }: Point): Point => ({ x: sharp(x), y: sharp(y) });

interface LeadersProps<Id extends string> {
  stage: RefObject<HTMLElement | null>;
  leaders: readonly LeaderSpec<Id>[];
  /** The data-part in the middle. The lines turn beside it. */
  body: string;
  /** The parts that get corner marks. */
  marks: readonly string[];
  /** The open slot. */
  active: Id;
  withLines: boolean;
  /** The slot whose item was equipped last, and a number that grows each time. */
  equipped: { slot: Id; count: number } | undefined;
}

function measure<Id extends string>(
  stage: HTMLElement,
  { leaders: specs, body, marks: marked, withLines }: LeadersProps<Id>,
): Drawing<Id> {
  const origin = stage.getBoundingClientRect();
  const boxOf = (selector: string): Box | undefined => {
    const box = stage.querySelector(selector)?.getBoundingClientRect();
    if (!box) return undefined;
    const { width, height } = box;
    return { x: box.x - origin.x, y: box.y - origin.y, width, height };
  };
  const partBox = (name: string | undefined) => boxOf(`[data-part="${name}"]`);

  const marks = marked.flatMap((name) => partBox(name) ?? []);
  const middle = partBox(body);
  if (!withLines || !middle) return { lines: [], marks };

  const lines = (["left", "right"] as const).flatMap((side) => {
    const leaders = specs.flatMap(({ id, side: ownSide, part: name, end }): Leader<Id>[] => {
      const slot = boxOf(`[data-slot="${id}"]`);
      const part = partBox(name);
      if (ownSide !== side || !slot || !part) return [];
      const from = {
        x: side === "left" ? slot.x + slot.width : slot.x,
        y: slot.y + slot.height / 2,
      };
      const to = end(part);
      // Almost level looks like a mistake, so the line then goes straight.
      if (Math.abs(to.y - from.y) < nearlyLevel) to.y = from.y;
      return [{ id, from, to }];
    });
    const slotEdge = leaders[0]?.from.x ?? 0;
    return side === "left"
      ? routeLeaders(leaders, slotEdge, middle.x)
      : routeLeaders(leaders, slotEdge, middle.x + middle.width);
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

/** The lines from the slots to what is in the middle, and the marks around what the open slot changes. */
export function Leaders<Id extends string>(props: LeadersProps<Id>) {
  const { stage, active, equipped } = props;
  const [drawing, setDrawing] = useState<Drawing<Id>>({ lines: [], marks: [] });
  const update = useRef(() => {});

  // On every render, because any change can move a part.
  useLayoutEffect(() => {
    update.current = () => {
      if (!stage.current) return;
      const next = measure(stage.current, props);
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
