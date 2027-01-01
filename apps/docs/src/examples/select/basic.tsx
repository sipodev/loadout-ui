import { Field } from "@/components/ui/field";
import { Select } from "@/components/ui/select";

const roles = [
  { value: "viewer", label: "Viewer" },
  { value: "commenter", label: "Commenter" },
  { value: "editor", label: "Editor" },
  { value: "admin", label: "Admin" },
  { value: "owner", label: "Owner", disabled: true },
];

export default function BasicExample() {
  return (
    <Field label="Role" className="w-full max-w-sm">
      <Select items={roles} placeholder="Pick a role" />
    </Field>
  );
}
