import { Checkbox } from "@/components/ui/checkbox";

import { offOn } from "../on-off";
import { defineStage, file, tag, importOf } from "../stage";

export const checkbox = defineStage({
  options: [
    {
      id: "state",
      label: "Starts",
      side: "left",
      choices: ["Unticked", "Ticked", "Mixed"],
      hint: "Use mixed on a parent when only some of its options are ticked.",
    },
    {
      id: "disabled",
      label: "Disabled",
      side: "right",
      choices: offOn,
      hint: "Say next to it why it can't be changed.",
    },
  ],
  render: ({ state, disabled }, small) => (
    <Checkbox
      key={state}
      defaultChecked={state === "Ticked"}
      indeterminate={state === "Mixed"}
      disabled={disabled === "On"}
    >
      {small ? "Copy" : "Send me a copy"}
    </Checkbox>
  ),
  code: ({ state, disabled }) =>
    file(
      [importOf("Checkbox")],
      tag(
        "Checkbox",
        [
          state === "Ticked" && "defaultChecked",
          state === "Mixed" && "indeterminate",
          disabled === "On" && "disabled",
        ],
        "Send me a copy",
      ),
    ),
  zoom: 1.5,
  keyboard: "Space ticks and unticks it",
  colors: () => ["foreground", "background"],
  since: "0.1.0",
});
