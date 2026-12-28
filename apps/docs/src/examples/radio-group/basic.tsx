import { Field, RadioGroup } from "loadoutui";

const deliveries = [
  { value: "standard", label: "Standard", description: "Arrives in 3 to 5 days. Free." },
  { value: "express", label: "Express", description: "Arrives tomorrow. €9." },
  { value: "pickup", label: "Pick up in store", description: "No store near you.", disabled: true },
];

export default function BasicExample() {
  return (
    <Field label="Delivery">
      <RadioGroup items={deliveries} defaultValue="standard" />
    </Field>
  );
}
