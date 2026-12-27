import type {
  ControllerRenderProps,
  FieldPath,
  FieldPathValue,
  FieldValues,
} from "react-hook-form";

import type { CheckboxProps } from "../checkbox/checkbox";
import type { SelectProps } from "../select/select";

type TextOf<Value> = Extract<Value, string>;

/** Connects a Select to a HookFormField: `<Select {...selectProps(field)} items={roles} />`. */
export function selectProps<Values extends FieldValues, Name extends FieldPath<Values>>({
  value,
  onChange,
  ref,
  disabled = false,
}: ControllerRenderProps<Values, Name>): Required<
  Pick<
    SelectProps<TextOf<FieldPathValue<Values, Name>>>,
    "value" | "onValueChange" | "ref" | "disabled"
  >
> {
  // An empty value shows the placeholder.
  return { value: value || null, onValueChange: onChange, ref, disabled };
}

/** Connects a Checkbox to a HookFormField: `<Checkbox {...checkboxProps(field)}>Agree</Checkbox>`. */
export function checkboxProps<Values extends FieldValues, Name extends FieldPath<Values>>({
  value,
  onChange,
  onBlur,
  ref,
  disabled = false,
}: ControllerRenderProps<Values, Name>): Required<
  Pick<CheckboxProps, "checked" | "onCheckedChange" | "onBlur" | "ref" | "disabled">
> {
  return {
    checked: Boolean(value),
    onCheckedChange: (checked) => onChange(checked),
    onBlur,
    ref,
    disabled,
  };
}
