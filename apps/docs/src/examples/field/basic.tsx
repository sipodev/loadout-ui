import { Field, Input } from "component-library";

export default function BasicExample() {
  return (
    <Field
      label="Project name"
      description="Shown to everyone on your team."
      className="w-full max-w-sm"
    >
      <Input />
    </Field>
  );
}
