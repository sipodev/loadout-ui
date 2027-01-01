import { type ReactElement, type ReactNode, useId, useState } from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";

import { cn } from "../../../lib/utils";
import { fade } from "../../../lib/styles";

export interface TooltipProps {
  /** A few words. Leave out anything people need, because touch screens don't show tooltips. */
  content: ReactNode;
  /** One element that can have focus, such as a Button. An icon button still needs aria-label. */
  children: ReactElement<{ "aria-label"?: string | undefined }>;
  /** The side it opens on, if there is room. Defaults to "top". */
  side?: "top" | "right" | "bottom" | "left";
  /** How long the pointer rests before it opens, in milliseconds. Defaults to 600. */
  delay?: number;
  className?: string;
}

/** Shows a short hint when the control inside is hovered or has keyboard focus. */
export function Tooltip({
  content,
  children,
  side = "top",
  delay = 600,
  className,
}: TooltipProps): ReactElement {
  const id = useId();
  const [open, setOpen] = useState(false);
  // An icon button often has its name as the tooltip, which would be read out twice.
  const describes = open && content !== children.props["aria-label"];

  return (
    <BaseTooltip.Root open={open} onOpenChange={setOpen}>
      <BaseTooltip.Trigger
        delay={delay}
        render={children}
        {...(describes && { "aria-describedby": id })}
      />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner side={side} sideOffset={8} className="z-50">
          <BaseTooltip.Popup
            id={id}
            role="tooltip"
            className={cn(
              "max-w-64 rounded-theme-sm bg-foreground px-2 py-1 font-body text-sm text-background",
              fade,
              className,
            )}
          >
            {content}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
