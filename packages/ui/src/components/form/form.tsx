import { type ComponentProps, type ReactElement, useContext, useRef, useState } from "react";
import { Form as BaseForm } from "@base-ui/react/form";
import { useFormStatus } from "react-dom";

import { cn } from "../../lib/cn";
import { Button, type ButtonProps } from "../button/button";
import { SubmittingContext } from "./submitting-context";

/** Messages by the `name` of the Field they belong to. */
export type FormErrors<Values extends object = Record<string, unknown>> = {
  [Name in keyof Values]?: string | string[];
};

type SubmitResult<Values extends object> = FormErrors<Values> | undefined | void;

export interface FormProps<Values extends object = Record<string, unknown>> extends Omit<
  ComponentProps<"form">,
  "className"
> {
  /**
   * Called with the values by Field name, once every field is valid. Return messages by Field name
   * to show them on those fields. While a returned promise is pending, FormSubmit shows a spinner
   * and the form can't be submitted again.
   */
  onFormSubmit?: (values: Values) => SubmitResult<Values> | Promise<SubmitResult<Values>>;
  /** Messages by Field name, for a form that submits with `action` instead of `onFormSubmit`. */
  errors?: FormErrors<Values>;
  /** When fields are first checked. After a failed submit they are always checked while typing. */
  validationMode?: "onSubmit" | "onBlur" | "onChange";
  className?: string;
}

/** Collects the values of the Fields inside, checks them, and moves focus to the first error. */
export function Form<Values extends object = Record<string, unknown>>({
  onFormSubmit,
  errors,
  className,
  ...props
}: FormProps<Values>): ReactElement {
  const [returnedErrors, setReturnedErrors] = useState<FormErrors<Values>>();
  const [submitting, setSubmitting] = useState(false);
  // State would be a render late to stop a second Enter press.
  const submittingRef = useRef(false);

  async function submit(values: Values) {
    if (!onFormSubmit || submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    try {
      setReturnedErrors((await onFormSubmit(values)) ?? undefined);
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  return (
    <SubmittingContext value={submitting}>
      <BaseForm
        {...props}
        errors={(returnedErrors ?? errors) as Record<string, string | string[]> | undefined}
        onFormSubmit={onFormSubmit && ((values) => submit(values as Values))}
        className={cn("flex flex-col gap-4 font-body", className)}
      />
    </SubmittingContext>
  );
}

/** The row of buttons at the end of a form. */
export function FormActions({ className, ...props }: ComponentProps<"div">): ReactElement {
  return <div {...props} className={cn("flex flex-wrap items-center gap-3", className)} />;
}

/** The button that submits the Form around it. It shows a spinner until the form is done. */
export function FormSubmit({ loading = false, ...props }: Omit<ButtonProps, "type">): ReactElement {
  const submitting = useContext(SubmittingContext);
  const { pending } = useFormStatus();
  return <Button {...props} type="submit" loading={loading || submitting || pending} />;
}
