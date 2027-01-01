import type { ReactNode } from "react";
import { Field } from "@/components/ui/field";
import { Select } from "@/components/ui/select";
import { Globe, Lock, Users } from "lucide-react";

const withIcon = (icon: ReactNode, text: string) => (
  <span className="flex items-center gap-2">
    {icon}
    {text}
  </span>
);

const audiences = [
  { value: "private", label: withIcon(<Lock />, "Only me") },
  { value: "team", label: withIcon(<Users />, "My team") },
  { value: "public", label: withIcon(<Globe />, "Everyone") },
];

export default function IconsExample() {
  return (
    <Field label="Who can see this" className="w-full max-w-sm">
      <Select items={audiences} defaultValue="team" />
    </Field>
  );
}
