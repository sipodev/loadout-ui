import type { ReactElement, ReactNode } from "react";
import { Field as BaseField } from "@base-ui/react/field";

import { cn } from "../../../lib/utils";
import { labelStyles } from "../label/label";

export interface FieldProps {
  label?: ReactNode;
  /** Help that stays visible, such as the format to use. */
  description?: ReactNode;
  /** What is wrong and how to fix it. Setting it marks the control as invalid. */
  error?: ReactNode;
  /** Disables the control inside. */
  disabled?: boolean;
  /** Identifies the value in a Form, and in the errors a Form shows. */
  name?: string;
  /** Checks the value in a Form. Return what is wrong, or nothing if the value is fine. */
  validate?: (
    value: unknown,
    formValues: Record<string, unknown>,
  ) => string | string[] | null | undefined | void;
  className?: string;
  /** One Input, Textarea, Select, Checkbox, RadioGroup or Switch. */
  children: ReactNode;
}

/** Connects a label, description and error to the control inside, also for screen readers. */
export function Field({
  label,
  description,
  error,
  disabled = false,
  name,
  validate,
  className,
  children,
}: FieldProps): ReactElement {
  return (
    <BaseField.Root
      invalid={Boolean(error)}
      disabled={disabled}
      name={name}
      validate={validate}
      className={cn("flex flex-col gap-1.5 font-body", className)}
    >
      {label && (
        <BaseField.Label className={cn(labelStyles, "self-start")}>{label}</BaseField.Label>
      )}
      {children}
      {description && (
        // Not faded when disabled: this is where a form explains why.
        <BaseField.Description className="text-sm text-muted-foreground">
          {description}
        </BaseField.Description>
      )}
      {error ? (
        <BaseField.Error match className="text-sm text-destructive-text">
          {error}
        </BaseField.Error>
      ) : (
        // Shows what the Form around it found, and nothing while the value is fine.
        <BaseField.Error className="text-sm text-destructive-text" />
      )}
    </BaseField.Root>
  );
}
