import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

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
