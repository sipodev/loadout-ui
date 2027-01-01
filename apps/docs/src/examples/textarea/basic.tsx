import { Field } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export default function BasicExample() {
  return (
    <Field label="Description" description="Optional." className="w-full max-w-sm">
      <Textarea rows={4} placeholder="What is this project for?" />
    </Field>
  );
}
