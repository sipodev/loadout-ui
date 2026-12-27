import { Field, Input } from "component-library";

export default function BasicExample() {
  return (
    <Field label="Email" className="w-full max-w-sm">
      <Input type="email" autoComplete="email" placeholder="name@example.com" />
    </Field>
  );
}
