import type { ComponentProps, ReactElement } from "react";
import { Field } from "@base-ui/react/field";

import { cn } from "../../../lib/utils";
import { controlBox } from "../../../lib/styles";

export interface TextareaProps extends Omit<
  ComponentProps<"textarea">,
  "className" | "value" | "defaultValue"
> {
  value?: string;
  defaultValue?: string;
  className?: string;
}

/** A text box for several lines. Put it in a Field to give it a label. */
export function Textarea({
  className,
  rows = 3,
  value,
  defaultValue,
  disabled,
  id,
  name,
  ref,
  ...props
}: TextareaProps): ReactElement {
  return (
    <Field.Control
      // Field.Control handles these itself, to keep the label and field state in step.
      {...{ value, defaultValue, disabled, id, name }}
      render={<textarea {...props} ref={ref} rows={rows} />}
      className={cn(
        controlBox,
        "min-h-10 resize-y py-2 placeholder:text-muted-foreground",
        className,
      )}
    />
  );
}
