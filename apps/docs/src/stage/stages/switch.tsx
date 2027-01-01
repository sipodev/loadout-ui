import { Field } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

import { offOn } from "../on-off";
import { defineStage, file, tag, importOf } from "../stage";

export const switchStage = defineStage({
  options: [
    {
      id: "starts",
      label: "Starts",
      side: "left",
      choices: offOn,
      hint: "Use a switch when the change happens at once. With a save button, use a Checkbox.",
    },
    {
      id: "description",
      label: "Description",
      side: "right",
      choices: offOn,
      hint: "Put the switch in a Field to say what the setting does.",
    },
    {
      id: "disabled",
      label: "Disabled",
      side: "right",
      choices: offOn,
      hint: "Say next to it why it can't be changed.",
    },
  ],
  render: ({ starts, description, disabled }, small) => {
    const control = (
      <Switch key={starts} defaultChecked={starts === "On"} disabled={disabled === "On"}>
        {small ? "Alerts" : "Email reminders"}
      </Switch>
    );
    return description === "On" ? (
      <Field description={small ? "Daily" : "We send one the day before."}>{control}</Field>
    ) : (
      control
    );
  },
  code: ({ starts, description, disabled }) => {
    const control = tag(
      "Switch",
      [starts === "On" && "defaultChecked", disabled === "On" && "disabled"],
      "Email reminders",
    );
    return file(
      [importOf(description === "On" && "Field", "Switch")],
      description === "On"
        ? tag("Field", ['description="We send one the day before."'], control)
        : control,
    );
  },
  zoom: 1.5,
  keyboard: "Space or Enter turns it on and off",
  colors: () => ["foreground", "background"],
  since: "0.3.0",
});
