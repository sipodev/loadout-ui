import type { ComponentProps, ReactElement, ReactNode } from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";

import { cn } from "../../../lib/utils";
import { optionBox, optionLabel } from "../../../lib/styles";

export interface SwitchProps extends Omit<
  ComponentProps<typeof BaseSwitch.Root>,
  "className" | "children" | "render"
> {
  /** The label. Leave it out only if you set aria-label. */
  children?: ReactNode;
  /** Applies to the whole control, label included. */
  className?: string;
}

/** Turns a setting on or off right away. In a form with a save button, use a Checkbox. */
export function Switch({ children, className, ...props }: SwitchProps): ReactElement {
  return (
    <label className={cn(optionLabel, className)}>
      <BaseSwitch.Root
        {...props}
        className={cn(
          optionBox,
          // Twice the theme's radius rounds the ends in Basic and keeps square themes square.
          "group inline-flex h-6 w-11 rounded-[calc(var(--ui-radius)*2)] p-0.5",
          "transition-colors duration-(--ui-motion-duration) motion-reduce:transition-none",
        )}
      >
        <BaseSwitch.Thumb
          className={cn(
            "aspect-square h-full rounded-[calc(var(--ui-radius)*2)] bg-muted-foreground group-data-checked:translate-x-5 group-data-checked:bg-primary-foreground",
            "transition-[translate,background-color] duration-(--ui-motion-duration) motion-reduce:transition-none",
          )}
        />
      </BaseSwitch.Root>
      {children}
    </label>
  );
}
