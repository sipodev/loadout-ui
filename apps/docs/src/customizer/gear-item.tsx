import type { ReactElement, ReactNode } from "react";
import { clsx } from "clsx";
import { corners, fonts, type Loadout } from "loadoutui/loadout";

import type { GearSlot } from "./gear";
import { iconSets } from "./icons";
import { scopeOf, titleStyle } from "./scope";

/** The box around a slot, an item or a theme. `on` is the one that is open or equipped. */
export const frame = (on: boolean, className?: string) =>
  clsx(
    "flex cursor-pointer items-center justify-center rounded-theme border-theme border-solid bg-surface text-surface-foreground",
    on ? "border-foreground shadow-[inset_0_0_0_2px_var(--ui-foreground)]" : "border-border",
    className,
  );

/** Shows its children in a loadout's colours and corners, whatever the page wears. */
export function InLoadout({
  loadout,
  className,
  children,
}: {
  loadout: Loadout;
  className?: string;
  children?: ReactNode;
}) {
  const { attributes, style } = scopeOf({ ...loadout, textSize: 100 });
  return (
    <span aria-hidden="true" {...attributes} style={style} className={className}>
      {children}
    </span>
  );
}

/** An item drawn as itself. Its size is in em, so it follows the font size of its box. */
export function GearItem({ slot, loadout }: { slot: GearSlot; loadout: Loadout }): ReactElement {
  switch (slot) {
    case "titleFont":
      return (
        <span aria-hidden="true" className="leading-none" style={titleStyle(loadout, "0.42em")}>
          Aa
        </span>
      );
    case "baseFont": {
      const { name, fallback } = fonts[loadout.baseFont];
      return (
        <span
          aria-hidden="true"
          className="text-[0.42em] leading-none"
          style={{ fontFamily: `"${name}", ${fallback}` }}
        >
          Aa
        </span>
      );
    }
    case "textSize":
      return (
        <span
          aria-hidden="true"
          className="leading-none font-medium"
          style={{ fontSize: `${(loadout.textSize / 100) * 0.3}em` }}
        >
          Aa
        </span>
      );
    case "palette":
      return (
        <InLoadout
          loadout={loadout}
          className="flex size-[0.6em] flex-col overflow-hidden rounded-theme-sm border border-solid border-foreground"
        >
          <span className="flex-3 bg-primary" />
          <span className="flex flex-2">
            <span className="flex-1 bg-foreground" />
            <span className="flex-1 bg-secondary" />
            <span className="flex-1 bg-muted" />
            <span className="flex-1 bg-background" />
          </span>
        </InLoadout>
      );
    case "icons": {
      const { home: Shape } = iconSets[loadout.icons];
      return <Shape aria-hidden="true" className="size-[0.44em]" />;
    }
    case "corners": {
      const radius = corners.find(({ id }) => id === loadout.corners)?.radius ?? 0;
      return (
        <span
          aria-hidden="true"
          className="mt-[0.12em] ml-[0.12em] size-[0.46em] border-t-[max(2px,0.04em)] border-l-[max(2px,0.04em)] border-solid border-foreground"
          // Twice the radius, because the corner is drawn larger than life.
          style={{ borderTopLeftRadius: `min(${radius * 2}px, 0.46em)` }}
        />
      );
    }
  }
}

/** A tiny rig: a title, a line of text and two buttons. */
export function MiniRig({ loadout, className }: { loadout: Loadout; className?: string }) {
  return (
    <InLoadout
      loadout={loadout}
      className={clsx(
        "flex h-10 w-12 shrink-0 flex-col justify-between rounded-theme-sm border-2 border-solid border-border bg-surface p-1",
        className,
      )}
    >
      <span className="h-1 w-6 bg-surface-foreground" />
      <span className="h-0.5 bg-muted-foreground" />
      <span className="flex items-end justify-between">
        <span className="h-1 w-4 bg-secondary" />
        <span className="h-2 w-4 rounded-theme-sm bg-primary" />
      </span>
    </InLoadout>
  );
}
