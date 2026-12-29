import type { ComponentProps, ReactElement, ReactNode } from "react";
import { Input as BaseInput } from "@base-ui/react/input";

import { cn } from "../../lib/cn";
import { controlBox } from "../../lib/control-box";
import { iconSize } from "../../lib/icon-size";

export interface InputProps extends Omit<ComponentProps<typeof BaseInput>, "className"> {
  /** Shown inside the box before the text, such as an icon. */
  start?: ReactNode;
  /** Shown inside the box after the text, such as an icon or a small IconButton. */
  end?: ReactNode;
  /** Applies to the whole box, with what is inside it. */
  className?: string;
}

const boxStyles = cn(controlBox, "h-10 placeholder:text-muted-foreground");

// Clicks go through to the text box, except on a button.
const slotStyles = cn(
  "pointer-events-none absolute inset-y-0 flex w-10 items-center justify-center text-muted-foreground peer-data-disabled:opacity-50 [&_button]:pointer-events-auto",
  iconSize,
);

/** A single-line text box. Put it in a Field to give it a label. */
export function Input({ start, end, className, ...props }: InputProps): ReactElement {
  if (!start && !end) return <BaseInput {...props} className={cn(boxStyles, className)} />;

  return (
    <div className={cn("relative w-full", className)}>
      <BaseInput
        {...props}
        className={cn(boxStyles, "peer", Boolean(start) && "pl-10", Boolean(end) && "pr-10")}
      />
      {start && <span className={cn(slotStyles, "left-0")}>{start}</span>}
      {end && <span className={cn(slotStyles, "right-0")}>{end}</span>}
    </div>
  );
}
