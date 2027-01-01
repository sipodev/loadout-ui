import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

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
