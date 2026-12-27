import type { ComponentProps, ReactElement, ReactNode } from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";

import { cn } from "../../lib/cn";
import { CheckIcon, MinusIcon } from "../../lib/icons";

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
    <label
      className={cn(
        "inline-flex cursor-pointer items-start gap-2 self-start font-body text-base has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50",
        className,
      )}
    >
      <BaseCheckbox.Root
        {...props}
        indeterminate={indeterminate}
        className={cn(
          "mt-0.5 inline-flex size-5 shrink-0 items-center justify-center border-theme border-solid rounded-theme-sm border-input bg-input-background text-primary-foreground focus-ring",
          // The ring colour, unlike primary, always stands out from the page.
          "data-checked:border-ring data-checked:bg-primary data-indeterminate:border-ring data-indeterminate:bg-primary",
          "data-invalid:border-destructive-text",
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
