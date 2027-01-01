import { useState } from "react";
import { Field } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

export default function DescriptionExample() {
  const [reminders, setReminders] = useState(true);

  return (
    <Field description={reminders ? "We'll remind you every morning at 9." : "No reminders."}>
      <Switch checked={reminders} onCheckedChange={(checked) => setReminders(checked)}>
        Daily reminder
      </Switch>
    </Field>
  );
}
