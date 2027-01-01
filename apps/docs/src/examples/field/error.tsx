import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function ErrorExample() {
  return (
    <Field
      label="Team URL"
      description="Letters, numbers and hyphens."
      error="Remove the space from the URL."
      className="w-full max-w-sm"
    >
      <Input defaultValue="my team" />
    </Field>
  );
}
