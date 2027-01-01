import { Combobox } from "@/components/ui/combobox";
import { Field } from "@/components/ui/field";

const countries = [
  { value: "at", label: "Austria" },
  { value: "be", label: "Belgium" },
  { value: "hr", label: "Croatia" },
  { value: "dk", label: "Denmark" },
  { value: "fr", label: "France" },
  { value: "de", label: "Germany" },
  { value: "it", label: "Italy" },
  { value: "nl", label: "Netherlands" },
  { value: "pl", label: "Poland" },
  { value: "pt", label: "Portugal" },
  { value: "si", label: "Slovenia" },
  { value: "es", label: "Spain" },
];

export default function BasicExample() {
  return (
    <Field label="Country" className="w-full max-w-sm">
      <Combobox items={countries} placeholder="Type to search" />
    </Field>
  );
}
