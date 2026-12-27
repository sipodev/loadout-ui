import { type ComponentProps, type ReactElement, type ReactNode, useRef } from "react";
import {
  type Control,
  type ControllerRenderProps,
  type FieldPath,
  type FieldValues,
  useController,
  useFormState,
  type UseFormReturn,
} from "react-hook-form";

import { cn } from "../../lib/cn";
import { Field, type FieldProps } from "../field/field";
import { SubmittingContext } from "../form/submitting-context";

export interface HookFormProps<Values extends FieldValues, Context, Output> extends Omit<
  ComponentProps<"form">,
  "className" | "onSubmit" | "action"
> {
  /** What React Hook Form's `useForm` returned. */
  form: UseFormReturn<Values, Context, Output>;
  /**
   * Called with the checked values. While a returned promise is pending, FormSubmit shows a spinner
   * and the form can't be submitted again.
   */
  onSubmit: (values: Output) => unknown;
  className?: string;
}

/** A form whose values and validation are handled by React Hook Form. */
export function HookForm<Values extends FieldValues, Context, Output = Values>({
  form,
  onSubmit,
  className,
  ...props
}: HookFormProps<Values, Context, Output>): ReactElement {
  const { isSubmitting } = useFormState({ control: form.control });
  // The state above is a render late to stop a second Enter press.
  const submittingRef = useRef(false);

  return (
    <SubmittingContext value={isSubmitting}>
      <form
        {...props}
        // The browser's own messages would hide the ones from the schema.
        noValidate
        onSubmit={async (event) => {
          event.preventDefault();
          if (submittingRef.current) return;
          submittingRef.current = true;
          try {
            await form.handleSubmit((values) => onSubmit(values))(event);
          } finally {
            submittingRef.current = false;
          }
        }}
        className={cn("flex flex-col gap-4 font-body", className)}
      />
    </SubmittingContext>
  );
}

export interface HookFormFieldProps<
  Values extends FieldValues,
  Name extends FieldPath<Values>,
  Context,
  Output,
> extends Omit<FieldProps, "name" | "error" | "validate" | "children"> {
  /** `form.control`. It gives `name` and the value their types. */
  control: Control<Values, Context, Output>;
  /** The value this field edits, such as `email` or `members.0.email`. */
  name: Name;
  /** Renders the control. Pass it the value, onChange, onBlur and ref it is given. */
  children: (field: ControllerRenderProps<Values, Name>) => ReactNode;
}

/** A Field connected to React Hook Form, which shows that value's error. */
export function HookFormField<
  Values extends FieldValues,
  Name extends FieldPath<Values>,
  Context,
  Output,
>({
  control,
  name,
  children,
  ...props
}: HookFormFieldProps<Values, Name, Context, Output>): ReactElement {
  const { field, fieldState } = useController({ control, name });
  return (
    <Field {...props} name={name} error={fieldState.error?.message}>
      {children(field)}
    </Field>
  );
}
