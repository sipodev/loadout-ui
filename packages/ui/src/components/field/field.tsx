import type { ReactElement, ReactNode } from "react";
import { Field as BaseField } from "@base-ui/react/field";

import { cn } from "../../lib/cn";
import { labelStyles } from "../label/label";

export interface FieldProps {
  label?: ReactNode;
  /** Help that stays visible, such as the format to use. */
  description?: ReactNode;
  /** What is wrong and how to fix it. Setting it marks the control as invalid. */
  error?: ReactNode;
  /** Disables the control inside. */
  disabled?: boolean;
  className?: string;
  /** One Input, Textarea, Select or Checkbox. */
  children: ReactNode;
}

/** Connects a label, description and error to the control inside, also for screen readers. */
export function Field({
  label,
  description,
  error,
  disabled = false,
  className,
  children,
}: FieldProps): ReactElement {
  return (
    <BaseField.Root
      invalid={Boolean(error)}
      disabled={disabled}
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
      {error && (
        <BaseField.Error match className="text-sm text-destructive-text">
          {error}
        </BaseField.Error>
      )}
    </BaseField.Root>
  );
}
