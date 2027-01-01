import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Link, Mail } from "lucide-react";

export default function IconsExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field label="Email">
        <Input type="email" autoComplete="email" start={<Mail />} />
      </Field>
      <Field label="Website">
        <Input type="url" autoComplete="url" end={<Link />} />
      </Field>
    </div>
  );
}
