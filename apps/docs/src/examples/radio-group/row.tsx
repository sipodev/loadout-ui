import { useState } from "react";
import { Field } from "@/components/ui/field";
import { RadioGroup } from "@/components/ui/radio-group";

type Size = "s" | "m" | "l";

const sizes = [
  { value: "s", label: "Small" },
  { value: "m", label: "Medium" },
  { value: "l", label: "Large" },
] as const;

export default function RowExample() {
  const [size, setSize] = useState<Size>("m");

  return (
    <Field label="Size" description={size === "l" ? "Large runs a little wide." : undefined}>
      <RadioGroup
        items={sizes}
        value={size}
        onValueChange={setSize}
        className="flex-row flex-wrap gap-x-6"
      />
    </Field>
  );
}
