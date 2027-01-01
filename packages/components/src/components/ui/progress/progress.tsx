import type { ComponentProps, ReactElement } from "react";
import { Progress as BaseProgress } from "@base-ui/react/progress";

import { cn } from "../../../lib/utils";

export interface ProgressProps extends Omit<
  ComponentProps<typeof BaseProgress.Root>,
  "className" | "children" | "render"
> {
  /** How far along it is, from `min` to `max`. Use null when that isn't known. */
  value: number | null;
  /** Draws the bar as this many blocks instead of one line. */
  segments?: number;
  className?: string;
}

// The edge keeps the end of the bar visible in palettes whose main colour is close to the background.
const end = "border-r-2 border-solid border-ring";

/** Shows how far along something is. Name it with aria-label or aria-labelledby. */
export function Progress({
  value,
  min = 0,
  max = 100,
  segments,
  className,
  ...props
}: ProgressProps): ReactElement {
  const share = value === null ? 1 : Math.min(1, Math.max(0, (value - min) / (max - min)));
  const filled = Math.round(share * (segments ?? 0));

  return (
    <BaseProgress.Root
      {...props}
      value={value}
      min={min}
      max={max}
      className={cn("w-full", className)}
    >
      <BaseProgress.Track
        className={cn(
          "box-content flex h-2 overflow-hidden rounded-theme-sm border-theme border-solid border-input bg-input-background",
          segments && "gap-px",
        )}
      >
        {segments && value !== null ? (
          Array.from({ length: segments }, (_, index) => (
            <span
              key={index}
              className={cn("flex-1", index < filled && "bg-primary", index === filled - 1 && end)}
            />
          ))
        ) : (
          <BaseProgress.Indicator
            className={cn(
              "bg-primary transition-[width] duration-(--ui-motion-duration) motion-reduce:transition-none",
              "data-indeterminate:w-full data-indeterminate:animate-pulse data-indeterminate:opacity-50 data-indeterminate:motion-reduce:animate-none",
              value !== null && share > 0 && share < 1 && end,
            )}
          />
        )}
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
