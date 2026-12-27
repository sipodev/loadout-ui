import { Checkbox, Field } from "loadoutui";

export default function ErrorExample() {
  return (
    <Field error="Accept the terms to continue.">
      <Checkbox required>I accept the terms</Checkbox>
    </Field>
  );
}
