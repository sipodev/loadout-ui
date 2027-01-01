import { clsx } from "clsx";

const popup = "rounded-theme-sm border border-solid border-foreground bg-surface";
const line = "block h-0.5 bg-current";

/** A tiny dialog, for the slots of a component that isn't on the page until it opens. */
export function DialogSketch({
  text = false,
  destructive = false,
  wide = false,
}: {
  text?: boolean;
  destructive?: boolean;
  wide?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={clsx(popup, "flex flex-col gap-1 p-1.5", wide ? "w-14" : "w-10")}
    >
      <span className={clsx(line, "h-1 w-5")} />
      {text && <span className={clsx(line, "opacity-60")} />}
      <span
        className={clsx(
          "mt-1 h-2 w-4 self-end rounded-theme-xs",
          destructive ? "bg-destructive" : "bg-primary",
        )}
      />
    </span>
  );
}

const sides = {
  top: "flex-col-reverse",
  bottom: "flex-col",
  left: "flex-row-reverse",
  right: "flex-row",
};
const aligns = { start: "items-start", center: "items-center", end: "items-end" };

/** A trigger, and where its popup opens. */
export function PlacementSketch({
  side,
  align = "center",
}: {
  side: keyof typeof sides;
  align?: keyof typeof aligns;
}) {
  return (
    <span aria-hidden="true" className={clsx("flex gap-1", sides[side], aligns[align])}>
      <span className="h-2.5 w-4 rounded-theme-xs bg-primary" />
      <span className={clsx(popup, "h-5 w-8")} />
    </span>
  );
}

/** A choice that is only words. */
export function TextSketch({ children }: { children: string }) {
  return (
    <span aria-hidden="true" className="font-mono text-sm">
      {children}
    </span>
  );
}
