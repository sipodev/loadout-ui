import type { ReactElement, ReactNode, Ref } from "react";
import { Select as BaseSelect } from "@base-ui/react/select";

import { cn } from "../../lib/cn";
import { controlBox } from "../../lib/control-box";
import { CheckIcon, ChevronDownIcon } from "../../lib/icons";

export interface SelectItem<Value extends string = string> {
  value: Value;
  /** Text, or text with something beside it such as an icon. */
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectProps<Value extends string = string> {
  items: readonly SelectItem<Value>[];
  value?: Value | null;
  defaultValue?: Value | null;
  onValueChange?: (value: Value) => void;
  /** Shown until something is picked. */
  placeholder?: ReactNode;
  disabled?: boolean;
  required?: boolean;
  /** The name the value is submitted under in a form. */
  name?: string;
  id?: string;
  className?: string;
  ref?: Ref<HTMLButtonElement>;
  /** Needed only outside a Field with a label. */
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

/** Picks one option from a list. Put it in a Field to give it a label. */
export function Select<Value extends string = string>({
  items,
  onValueChange,
  placeholder,
  className,
  ref,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  ...props
}: SelectProps<Value>): ReactElement {
  return (
    <BaseSelect.Root<Value>
      {...props}
      items={items}
      onValueChange={(value) => {
        // Null only means "cleared", which this component has no way to do.
        if (value !== null) onValueChange?.(value);
      }}
    >
      <BaseSelect.Trigger
        ref={ref}
        aria-label={ariaLabel}
        // Set only when given, so it doesn't undo the link to a Field's label.
        {...(ariaLabelledby && { "aria-labelledby": ariaLabelledby })}
        className={cn(
          controlBox,
          "flex h-10 cursor-pointer items-center justify-between gap-2 text-left select-none",
          className,
        )}
      >
        <BaseSelect.Value
          placeholder={placeholder}
          className="truncate data-placeholder:text-muted-foreground"
        />
        <BaseSelect.Icon className="shrink-0">
          <ChevronDownIcon className="size-4" />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner sideOffset={4} alignItemWithTrigger={false} className="z-50">
          <BaseSelect.Popup
            className={cn(
              "max-h-(--available-height) min-w-(--anchor-width) overflow-y-auto border-theme border-solid rounded-theme border-border bg-surface p-1 font-body text-surface-foreground shadow-theme outline-hidden",
              "transition-opacity duration-(--ui-motion-duration) data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
            )}
          >
            <BaseSelect.List>
              {items.map((item) => (
                <BaseSelect.Item
                  key={item.value}
                  value={item.value}
                  disabled={item.disabled}
                  className="flex min-h-9 cursor-pointer items-center justify-between gap-4 rounded-theme-sm px-2 text-base outline-hidden select-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-highlighted:bg-muted"
                >
                  <BaseSelect.ItemText>{item.label}</BaseSelect.ItemText>
                  <span className="size-4 shrink-0">
                    <BaseSelect.ItemIndicator>
                      <CheckIcon className="size-4" />
                    </BaseSelect.ItemIndicator>
                  </span>
                </BaseSelect.Item>
              ))}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
