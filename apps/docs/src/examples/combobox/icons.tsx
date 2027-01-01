import { Combobox, Field } from "loadoutui";
import { Bug, CircleHelp, Lightbulb } from "lucide-react";

const kinds = [
  { value: "bug", label: "Bug", icon: <Bug /> },
  { value: "idea", label: "Idea", icon: <Lightbulb /> },
  { value: "question", label: "Question", icon: <CircleHelp /> },
];

export default function IconsExample() {
  return (
    <Field label="Kind" className="w-full max-w-sm">
      <Combobox items={kinds} defaultValue="idea" />
    </Field>
  );
}
