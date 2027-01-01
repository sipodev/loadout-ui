import { DatePicker } from "@/components/ui/date-picker";
import { Field } from "@/components/ui/field";

export default function BirthdayExample() {
  return (
    <Field label="Date of birth" className="w-full max-w-xs">
      <DatePicker monthSelect min="1920-01-01" max="2026-12-31" defaultMonth="1990-01-01" />
    </Field>
  );
}
