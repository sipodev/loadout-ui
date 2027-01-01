import type { ComponentProps, ReactElement } from "react";
import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";

import { cn } from "../../../lib/utils";

export interface ScrollAreaProps extends Omit<ComponentProps<"div">, "className"> {
  /** The directions it scrolls in. Defaults to "vertical". */
  orientation?: "vertical" | "horizontal" | "both";
  /** When the scrollbars show: always, or only on hover and while scrolling. Defaults to "always". */
  scrollbars?: "always" | "hover";
  /** Give it a height or a width here, so there is something to scroll. */
  className?: string;
}

const thumb = "rounded-theme-xs bg-input hover:bg-ring data-scrolling:bg-ring";

/** Scrolls what doesn't fit, with scrollbars that look the same in every browser. */
export function ScrollArea({
  orientation = "vertical",
  scrollbars = "always",
  className,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  ...props
}: ScrollAreaProps): ReactElement {
  const bar = cn(
    "z-10 flex touch-none p-0.5 select-none",
    scrollbars === "hover" &&
      "pointer-events-none opacity-0 transition-opacity duration-(--ui-motion-duration) data-hovering:pointer-events-auto data-hovering:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 motion-reduce:transition-none",
  );
  const named = Boolean(ariaLabel || ariaLabelledby);

  return (
    <BaseScrollArea.Root
      {...props}
      data-scrollbars={scrollbars}
      className={cn("relative flex min-h-0 min-w-0 flex-col", className)}
    >
      <BaseScrollArea.Viewport
        // Keyboards scroll the viewport, so that is the part with the name.
        role={named ? "region" : undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        className={cn(
          "min-h-0 w-full grow focus-ring -outline-offset-2",
          // Room for the bar, so it never covers what is under it.
          scrollbars === "always" && "data-has-overflow-x:pb-3 data-has-overflow-y:pr-3",
        )}
      >
        <BaseScrollArea.Content
          // Base UI makes the content as wide as it wants to be, which stops text from wrapping.
          style={orientation === "vertical" ? { minWidth: 0 } : undefined}
        >
          {children}
        </BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      {orientation !== "horizontal" && (
        <BaseScrollArea.Scrollbar orientation="vertical" className={cn(bar, "w-3 justify-center")}>
          <BaseScrollArea.Thumb className={cn(thumb, "w-full")} />
        </BaseScrollArea.Scrollbar>
      )}
      {orientation !== "vertical" && (
        <BaseScrollArea.Scrollbar orientation="horizontal" className={cn(bar, "h-3 items-center")}>
          <BaseScrollArea.Thumb className={cn(thumb, "h-full")} />
        </BaseScrollArea.Scrollbar>
      )}
      {orientation === "both" && <BaseScrollArea.Corner />}
    </BaseScrollArea.Root>
  );
}
