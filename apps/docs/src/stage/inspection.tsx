import { type ReactNode, useLayoutEffect, useMemo, useRef, useState } from "react";
import { clsx } from "clsx";
import { Button, ButtonLink } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Link } from "react-router";

import { CodeBlock } from "../components/code-block";
import "../customizer/customizer.css";
import { equippedIn, themeOf } from "../customizer/gear";
import { frame } from "../customizer/gear-item";
import { Leaders, type LeaderSpec } from "../customizer/leaders";
import { scopeOf } from "../customizer/scope";
import { useContrasts } from "../customizer/stats";
import { useWide } from "../customizer/use-wide";
import { useLoadouts } from "../site/loadouts";
import sizes from "./sizes.json";
import type { Stage, StageOption } from "./stage";

type Values = Record<string, string>;

const initialOf = ({ choices, initial = choices[0] ?? "" }: StageOption) => initial;

/** Where the lines on one side end: beside the component, or above and below it. */
function endsOf(count: number): ("top" | "middle" | "bottom")[] {
  if (count === 1) return ["middle"];
  return count === 2 ? ["top", "bottom"] : ["top", "middle", "bottom"];
}

function leadersOf(options: readonly StageOption[]): LeaderSpec<string>[] {
  return (["left", "right"] as const).flatMap((side) => {
    const own = options.filter((option) => option.side === side);
    const ends = endsOf(own.length);
    return own.map(({ id }, index) => ({
      id,
      side,
      part: "item",
      end: ({ x, y, width, height }) => {
        const inset = Math.min(14, width / 3);
        if (ends[index] === "middle")
          return { x: side === "left" ? x - 10 : x + width + 10, y: y + height / 2 };
        return {
          x: side === "left" ? x + inset : x + width - inset,
          y: ends[index] === "top" ? y - 14 : y + height + 14,
        };
      },
    }));
  });
}

/**
 * The live component with its options in slots around it, the code for what it shows, and real
 * numbers about it.
 */
export function Inspection({ name, title, stage }: { name: string; title: string; stage: Stage }) {
  const { state, loadout } = useLoadouts();
  const isWide = useWide();
  const area = useRef<HTMLDivElement>(null);
  const initial = useMemo<Values>(
    () => Object.fromEntries(stage.options.map((option) => [option.id, initialOf(option)])),
    [stage],
  );
  const leaders = useMemo(() => leadersOf(stage.options), [stage]);
  const [values, setValues] = useState(initial);
  const [openId, setOpenId] = useState(stage.options[0]?.id ?? "");
  const [tried, setTried] = useState<string>();
  const [equipped, setEquipped] = useState<{ slot: string; count: number }>();

  const open = stage.options.find(({ id }) => id === openId);
  const conflictWith = (choice: string) => stage.conflict?.({ ...values, [openId]: choice });
  const conflict = tried === undefined ? undefined : conflictWith(tried);
  const shown = tried === undefined || conflict ? values : { ...values, [openId]: tried };
  const isChanged = stage.options.some(({ id }) => values[id] !== initial[id]);

  const [text, behind] = stage.colors(shown);
  const pairs = useMemo(() => [[text, behind] as const], [text, behind]);
  const [[contrast = 0] = [], probe] = useContrasts(loadout, pairs);
  const size = (sizes as Record<string, number>)[name];

  // The page already has the text size, so here it would count twice.
  const canvas = useMemo(
    () => scopeOf({ ...loadout, textSize: 100 }, isWide ? stage.zoom : 1.1),
    [loadout, isWide, stage],
  );

  const slot = (option: StageOption) => {
    const { id, label, side, draw } = option;
    const value = values[id] ?? "";
    const isOpen = id === openId;
    return (
      <Picked
        key={id}
        name={`${label} ${value}`}
        isOn={isOpen}
        onPick={() => {
          setOpenId(id);
          setTried(undefined);
        }}
        className={clsx(
          "flex min-w-0 flex-col items-center gap-1.5 text-center text-xs leading-tight lg:w-40 lg:gap-2.5",
          side === "left" ? "lg:flex-row-reverse lg:text-right" : "lg:flex-row lg:text-left",
        )}
      >
        <span
          data-slot={id}
          className={frame(isOpen, "relative h-16 w-full shrink-0 overflow-hidden lg:size-18")}
        >
          <span
            key={equipped?.slot === id ? equipped.count : 0}
            className={clsx("inline-flex", equipped?.slot === id && "gear-snap")}
          >
            {draw ? (
              draw(value)
            ) : (
              <Fitted>{stage.render({ ...initial, [id]: value }, true)}</Fitted>
            )}
          </span>
        </span>
        <span className="flex w-full min-w-0 flex-col gap-0.5">
          <span className="text-muted-foreground">{label}</span>
          <span className="text-[0.8125rem] font-medium wrap-anywhere">{value}</span>
        </span>
      </Picked>
    );
  };

  const stats = [
    { label: "Keyboard", value: stage.keyboard, isWords: true },
    { label: "Text contrast", value: `${contrast.toFixed(1)}:1` },
    { label: "Download, without React", value: `${size} KB` },
    { label: "Added in", value: stage.since },
  ];

  return (
    <section
      aria-label={`Try ${title}`}
      className="overflow-hidden rounded-theme border-theme border-border"
    >
      <div
        ref={area}
        className="relative grid grid-cols-3 items-center gap-2 p-3 lg:flex lg:justify-between lg:gap-0 lg:px-6 lg:py-7"
      >
        <div className="contents lg:flex lg:flex-col lg:gap-3">
          {stage.options.filter(({ side }) => side === "left").map(slot)}
        </div>
        <div
          style={canvas.style}
          className="col-span-3 flex min-h-36 min-w-0 items-center justify-center p-4 font-body text-base max-lg:-order-1 lg:min-h-0 lg:grow lg:px-12 lg:py-8"
        >
          <div data-part="item" className="flex max-w-full min-w-0 flex-col">
            {stage.render(shown, false)}
          </div>
        </div>
        <div className="contents lg:flex lg:flex-col lg:gap-3">
          {stage.options.filter(({ side }) => side === "right").map(slot)}
        </div>
        <Leaders
          stage={area}
          leaders={leaders}
          body="item"
          marks={["item"]}
          active={openId}
          withLines={isWide}
          equipped={equipped}
        />
      </div>

      <div className="flex flex-col divide-border border-t-theme border-border bg-surface text-surface-foreground max-lg:divide-y-(length:--ui-border-width) lg:flex-row lg:divide-x-(length:--ui-border-width)">
        <section aria-label="Choices" className="flex min-w-0 grow flex-col gap-2 p-4">
          <h2 className="text-sm font-semibold">{open?.label}</h2>
          <output className="block min-h-10 max-w-prose text-sm text-muted-foreground lg:min-h-5">
            {conflict ?? open?.hint ?? "Hover to try a choice, and click to equip it."}
          </output>
          <ul className="relative flex gap-2 overflow-x-auto p-1">
            {open?.choices.map((choice) => {
              const isOn = values[openId] === choice;
              const isBlocked = conflictWith(choice) !== undefined;
              return (
                <li key={choice}>
                  <Picked
                    name={choice}
                    isOn={isOn}
                    isBlocked={isBlocked}
                    onPick={() => {
                      setValues({ ...values, [openId]: choice });
                      setEquipped({ slot: openId, count: (equipped?.count ?? 0) + 1 });
                    }}
                    onTry={(isTried) => setTried(isTried ? choice : undefined)}
                    className="flex w-20 flex-col items-center gap-1 text-center text-xs leading-tight"
                  >
                    <span
                      className={frame(
                        isOn,
                        clsx(
                          "relative size-20 overflow-hidden",
                          (isBlocked || (tried === choice && !isOn)) && "border-dashed",
                        ),
                      )}
                    >
                      {open.draw ? (
                        open.draw(choice)
                      ) : (
                        <Fitted>{stage.render({ ...initial, [openId]: choice }, true)}</Fitted>
                      )}
                    </span>
                    <span className="flex min-h-8 flex-col items-center gap-0.5">
                      {choice}
                      {isOn && (
                        <span className="flex items-center gap-0.5 font-semibold">
                          <Check aria-hidden="true" className="size-3" />
                          Equipped
                        </span>
                      )}
                      {isBlocked && <span className="font-semibold">Can't combine</span>}
                    </span>
                  </Picked>
                </li>
              );
            })}
          </ul>
        </section>
        <section aria-label="Stats" className="p-4 lg:w-80 lg:shrink-0">
          <h2 className="text-sm font-semibold">Stats</h2>
          <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-3 leading-tight">
            {stats.map(({ label, value, isWords }) => (
              <div key={label}>
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className={clsx("mt-0.5 text-sm", !isWords && "font-mono")}>{value}</dd>
              </div>
            ))}
          </dl>
          {probe}
        </section>
      </div>

      <div className="border-t-theme border-border *:rounded-none *:border-0">
        <CodeBlock label={`${title} on the stage`} code={stage.code(shown, loadout.icons)} />
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t-theme border-border bg-surface px-4 py-3 text-surface-foreground">
        <p className="mr-auto text-sm text-muted-foreground">
          Wearing {state.saved[state.active]?.name}: {themeOf(loadout.theme).label},{" "}
          {equippedIn("palette", loadout)}, {loadout.mode}
        </p>
        <Button variant="ghost" size="sm" disabled={!isChanged} onClick={() => setValues(initial)}>
          Reset
        </Button>
        <ButtonLink variant="secondary" size="sm" render={<Link to="/customizer" />}>
          Change this loadout
        </ButtonLink>
      </div>
    </section>
  );
}

/**
 * A picture with a button over it. The button can't be around the picture, because many pictures
 * have a button inside.
 */
function Picked({
  name,
  isOn,
  isBlocked = false,
  onPick,
  onTry,
  className,
  children,
}: {
  name: string;
  isOn: boolean;
  isBlocked?: boolean;
  onPick: () => void;
  onTry?: (isTried: boolean) => void;
  className: string;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      <div aria-hidden="true" className={className}>
        {children}
      </div>
      <button
        type="button"
        aria-label={name}
        aria-pressed={isOn}
        aria-disabled={isBlocked}
        onClick={() => {
          if (!isBlocked) onPick();
        }}
        onFocus={() => onTry?.(true)}
        onBlur={() => onTry?.(false)}
        onPointerEnter={() => onTry?.(true)}
        onPointerLeave={() => onTry?.(false)}
        className={clsx(
          "absolute inset-0 rounded-theme focus-ring",
          isBlocked ? "cursor-not-allowed" : "cursor-pointer",
        )}
      />
    </div>
  );
}

/** Shrinks its content until it fits the box around it. It's a picture, so it can't be used. */
function Fitted({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  // On every render, because another choice or loadout has another size.
  useLayoutEffect(() => {
    const element = ref.current;
    const box = element?.closest<HTMLElement>("[data-slot], .overflow-hidden");
    if (!element || !box) return;
    const room = 0.84;
    const scale = Math.min(
      1,
      (box.clientWidth * room) / element.offsetWidth,
      (box.clientHeight * room) / element.offsetHeight,
    );
    element.style.scale = String(scale);
  });

  return (
    <span
      ref={ref}
      inert
      className="absolute top-1/2 left-1/2 flex w-max -translate-1/2 flex-col text-left text-base text-foreground select-none"
    >
      {children}
    </span>
  );
}
