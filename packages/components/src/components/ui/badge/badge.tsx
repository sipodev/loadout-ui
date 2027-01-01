import type { ComponentProps, ReactElement } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../../lib/utils";
import { iconSize } from "../../../lib/styles";

const badgeVariants = cva(
  [
    "inline-flex h-6 shrink-0 items-center gap-1 rounded-theme-sm border-theme border-solid px-2",
    "font-control text-control-xs leading-none font-(weight:--ui-control-weight) tracking-(--ui-control-tracking) whitespace-nowrap",
    iconSize,
  ],
  {
    variants: {
      variant: {
        primary: "border-control-border bg-primary text-primary-foreground",
        secondary: "border-control-border bg-secondary text-secondary-foreground",
        outline: "border-input bg-transparent text-inherit",
        destructive: "border-control-border bg-destructive text-destructive-foreground",
      },
    },
    defaultVariants: { variant: "secondary" },
  },
);

export interface BadgeProps extends ComponentProps<"span"> {
  /** Defaults to "secondary". */
  variant?: NonNullable<VariantProps<typeof badgeVariants>["variant"]>;
}

/** A short label for a status, a count or a category. */
export function Badge({ variant = "secondary", className, ...props }: BadgeProps): ReactElement {
  return <span {...props} className={cn(badgeVariants({ variant }), className)} />;
}
