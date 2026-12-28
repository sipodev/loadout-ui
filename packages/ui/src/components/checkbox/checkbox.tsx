import type { ComponentProps, ReactElement, ReactNode } from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";

import { cn } from "../../lib/cn";
import { CheckIcon, MinusIcon } from "../../lib/icons";
import { optionBox, optionLabel } from "../../lib/option-label";

export interface CheckboxProps extends Omit<
  ComponentProps<typeof BaseCheckbox.Root>,
  "className" | "children" | "render"
> {
  /** The label. Leave it out only if you set aria-label. */
  children?: ReactNode;
  /** Applies to the whole control, label included. */
  className?: string;
}

export function Checkbox({
  children,
  className,
  indeterminate = false,
  ...props
}: CheckboxProps): ReactElement {
  const Mark = indeterminate ? MinusIcon : CheckIcon;
  return (
    <label className={cn(optionLabel, className)}>
      <BaseCheckbox.Root
        {...props}
        indeterminate={indeterminate}
        className={cn(
          optionBox,
          "mt-0.5 inline-flex size-5 items-center justify-center rounded-theme-sm text-primary-foreground",
          "data-indeterminate:border-ring data-indeterminate:bg-primary",
        )}
      >
        <BaseCheckbox.Indicator className="flex size-full">
          <Mark className="size-full" />
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      {children}
    </label>
  );
}
