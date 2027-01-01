import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";

export default function ErrorExample() {
  return (
    <Field error="Accept the terms to continue.">
      <Checkbox required>I accept the terms</Checkbox>
    </Field>
  );
}
