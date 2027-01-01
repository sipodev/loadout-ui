import type { ComponentProps, ReactElement } from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";

import { cn } from "../../lib/cn";
import { popupBox } from "../../lib/popup";
import { titleStyles } from "../../lib/title-styles";

export type PopoverProps = ComponentProps<typeof BasePopover.Root>;

/** Holds the trigger and the content. Renders nothing itself. */
export function Popover(props: PopoverProps): ReactElement {
  return <BasePopover.Root {...props} />;
}

/** Opens the popover. Give it a look with `render={<Button />}`. */
export function PopoverTrigger(props: ComponentProps<typeof BasePopover.Trigger>): ReactElement {
  return <BasePopover.Trigger {...props} />;
}

/** Closes the popover. Give it a look with `render={<Button />}`. */
export function PopoverClose(props: ComponentProps<typeof BasePopover.Close>): ReactElement {
  return <BasePopover.Close {...props} />;
}

export interface PopoverContentProps extends Omit<
  ComponentProps<typeof BasePopover.Popup>,
  "className"
> {
  /** The side of the trigger it opens on, if there is room. Defaults to "bottom". */
  side?: "top" | "right" | "bottom" | "left";
  /** The edge of the trigger it lines up with. Defaults to "center". */
  align?: "start" | "center" | "end";
  className?: string;
}

/** The box that opens. Name it with a PopoverTitle or `aria-label`. */
export function PopoverContent({
  side = "bottom",
  align = "center",
  className,
  ...props
}: PopoverContentProps): ReactElement {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner
        side={side}
        align={align}
        sideOffset={6}
        collisionPadding={8}
        // Tall content scrolls instead of moving to a side where it covers the page.
        collisionAvoidance={{ fallbackAxisSide: "none" }}
        className="z-50"
      >
        <BasePopover.Popup {...props} className={cn(popupBox, "w-72 p-4", className)} />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}

export interface PopoverTitleProps extends Omit<
  ComponentProps<typeof BasePopover.Title>,
  "className"
> {
  className?: string;
}

/** Names the popover, also for screen readers. */
export function PopoverTitle({ className, ...props }: PopoverTitleProps): ReactElement {
  return <BasePopover.Title {...props} className={cn(titleStyles, className)} />;
}

export interface PopoverDescriptionProps extends Omit<
  ComponentProps<typeof BasePopover.Description>,
  "className"
> {
  className?: string;
}

export function PopoverDescription({ className, ...props }: PopoverDescriptionProps): ReactElement {
  return (
    <BasePopover.Description
      {...props}
      className={cn("mt-1 text-sm text-muted-foreground", className)}
    />
  );
}
