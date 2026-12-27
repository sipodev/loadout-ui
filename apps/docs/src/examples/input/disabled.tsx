import { Field, Input } from "loadoutui";

export default function DisabledExample() {
  return (
    <Field
      label="Workspace"
      description="Ask an admin to change this."
      disabled
      className="w-full max-w-sm"
    >
      <Input defaultValue="Northwind" />
    </Field>
  );
}
