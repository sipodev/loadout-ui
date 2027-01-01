import { DatePicker, Field } from "loadoutui";

export default function BirthdayExample() {
  return (
    <Field label="Date of birth" className="w-full max-w-xs">
      <DatePicker monthSelect min="1920-01-01" max="2026-12-31" defaultMonth="1990-01-01" />
    </Field>
  );
}
