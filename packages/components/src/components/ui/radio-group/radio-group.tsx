import { type FocusEventHandler, type ReactElement, type ReactNode, type Ref, useId } from "react";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";

import { cn } from "../../../lib/utils";
import { optionBox, optionLabel } from "../../../lib/styles";

export interface RadioGroupItem<Value extends string = string> {
  value: Value;
  label: ReactNode;
  /** More about this option, shown under its label. */
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps<Value extends string = string> {
  items: readonly RadioGroupItem<Value>[];
  value?: Value | null;
  defaultValue?: Value | null;
  onValueChange?: (value: Value) => void;
  onBlur?: FocusEventHandler<HTMLDivElement>;
  disabled?: boolean;
  required?: boolean;
  /** The name the value is submitted under in a form. */
  name?: string;
  id?: string;
  className?: string;
  ref?: Ref<HTMLDivElement>;
  /** The input of the picked option, or of the first one. Focus it to focus the group. */
  inputRef?: Ref<HTMLInputElement>;
  /** Needed only outside a Field with a label. */
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

/** Picks one option from a few that are all visible. Put it in a Field to give it a label. */
export function RadioGroup<Value extends string = string>({
  items,
  onValueChange,
  className,
  "aria-labelledby": ariaLabelledby,
  ...props
}: RadioGroupProps<Value>): ReactElement {
  const id = useId();
  return (
    <BaseRadioGroup<Value | null>
      {...props}
      // Set only when given, so it doesn't undo the link to a Field's label.
      {...(ariaLabelledby && { "aria-labelledby": ariaLabelledby })}
      onValueChange={(value) => {
        if (value !== null) onValueChange?.(value);
      }}
      className={cn("flex flex-col gap-2", className)}
    >
      {items.map((item, index) => {
        const labelId = `${id}-${index}`;
        const descriptionId = `${labelId}-description`;
        return (
          <label key={item.value} className={optionLabel}>
            <BaseRadio.Root
              value={item.value}
              disabled={item.disabled}
              // Otherwise a Field around the group would name every option after itself.
              aria-labelledby={labelId}
              aria-describedby={item.description ? descriptionId : undefined}
              className={cn(
                optionBox,
                "mt-0.5 inline-flex size-5 items-center justify-center rounded-full",
              )}
            >
              <BaseRadio.Indicator className="size-2 rounded-full bg-primary-foreground" />
            </BaseRadio.Root>
            <span>
              <span id={labelId}>{item.label}</span>
              {item.description && (
                <span id={descriptionId} className="block text-sm text-muted-foreground">
                  {item.description}
                </span>
              )}
            </span>
          </label>
        );
      })}
    </BaseRadioGroup>
  );
}
