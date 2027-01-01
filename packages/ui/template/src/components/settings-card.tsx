import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { RadioGroup } from "@/components/ui/radio-group";

const difficulties = [
  { value: "easy", label: "Easy", description: "Gear never breaks" },
  { value: "normal", label: "Normal", description: "Gear wears out slowly" },
  { value: "hard", label: "Hard", description: "Repair it often" },
];

/** A card with a choice and a few things to turn on. */
export function SettingsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>Settings</CardTitle>
        <CardDescription>An example that saves nothing yet.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <Field label="Difficulty">
          <RadioGroup items={difficulties} defaultValue="normal" />
        </Field>
        <div className="grid gap-2">
          <Checkbox defaultChecked>Warn me about heavy loads</Checkbox>
          <Checkbox>Share my inventory</Checkbox>
        </div>
      </CardContent>
    </Card>
  );
}
