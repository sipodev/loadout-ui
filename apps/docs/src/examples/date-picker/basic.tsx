import { DatePicker } from "@/components/ui/date-picker";
import { Field } from "@/components/ui/field";

export default function BasicExample() {
  return (
    <Field
      label="Start date"
      description="Type it, such as 31 Jan 2027, or open the calendar."
      className="w-full max-w-xs"
    >
      <DatePicker />
    </Field>
  );
}
