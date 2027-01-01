import type {
  ControllerRenderProps,
  FieldPath,
  FieldPathValue,
  FieldValues,
} from "react-hook-form";

import type { CheckboxProps } from "../checkbox/checkbox";
import type { ComboboxProps } from "../combobox/combobox";
import type { DatePickerProps } from "../date-picker/date-picker";
import type { RadioGroupProps } from "../radio-group/radio-group";
import type { SelectProps } from "../select/select";
import type { SwitchProps } from "../switch/switch";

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

/** Connects a Combobox to a HookFormField: `<Combobox {...comboboxProps(field)} items={cities} />`. */
export function comboboxProps<Values extends FieldValues, Name extends FieldPath<Values>>({
  value,
  onChange,
  onBlur,
  ref,
  disabled = false,
}: ControllerRenderProps<Values, Name>): Required<
  Pick<
    ComboboxProps<TextOf<FieldPathValue<Values, Name>>>,
    "value" | "onValueChange" | "onBlur" | "ref" | "disabled"
  >
> {
  return { value: value || null, onValueChange: onChange, onBlur, ref, disabled };
}

/** Connects a DatePicker to a HookFormField: `<DatePicker {...datePickerProps(field)} />`. */
export function datePickerProps<Values extends FieldValues, Name extends FieldPath<Values>>({
  value,
  onChange,
  onBlur,
  ref,
  disabled = false,
}: ControllerRenderProps<Values, Name>): Required<
  Pick<DatePickerProps, "value" | "onValueChange" | "onBlur" | "ref" | "disabled">
> {
  return { value: value || null, onValueChange: onChange, onBlur, ref, disabled };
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

/** Connects a Switch to a HookFormField: `<Switch {...switchProps(field)}>Reminders</Switch>`. */
export function switchProps<Values extends FieldValues, Name extends FieldPath<Values>>(
  field: ControllerRenderProps<Values, Name>,
): Required<Pick<SwitchProps, "checked" | "onCheckedChange" | "onBlur" | "ref" | "disabled">> {
  return checkboxProps(field);
}

/** Connects a RadioGroup to a HookFormField: `<RadioGroup {...radioGroupProps(field)} items={plans} />`. */
export function radioGroupProps<Values extends FieldValues, Name extends FieldPath<Values>>({
  value,
  onChange,
  onBlur,
  ref,
  disabled = false,
}: ControllerRenderProps<Values, Name>): Required<
  Pick<
    RadioGroupProps<TextOf<FieldPathValue<Values, Name>>>,
    "value" | "onValueChange" | "onBlur" | "inputRef" | "disabled"
  >
> {
  // The group itself can't be focused, so React Hook Form gets the radio to focus instead.
  return { value: value || null, onValueChange: onChange, onBlur, inputRef: ref, disabled };
}
