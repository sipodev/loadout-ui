import { Textarea } from "@/components/ui/textarea";

import { offOn } from "../on-off";
import { defineStage, file, tag, importOf } from "../stage";

const heights = { "2": 2, "3": 3, "5": 5 } as const;

export const textarea = defineStage({
  options: [
    {
      id: "rows",
      label: "Rows",
      side: "left",
      choices: ["2", "3", "5"],
      initial: "3",
      hint: "Set it to the length you expect. People can drag the corner to make it taller.",
    },
    {
      id: "disabled",
      label: "Disabled",
      side: "right",
      choices: offOn,
      hint: "Say why it can't be changed, and who can change it.",
    },
  ],
  render: ({ rows, disabled }, small) => (
    <Textarea
      aria-label="Note"
      placeholder={small ? "Note" : "What should we know?"}
      rows={heights[rows]}
      disabled={disabled === "On"}
      className={small ? "w-32" : "w-64 max-w-full"}
    />
  ),
  code: ({ rows, disabled }) =>
    file(
      [importOf("Field", "Textarea")],
      tag(
        "Field",
        ['label="Note"'],
        tag("Textarea", [
          rows !== "3" && `rows={${rows}}`,
          'placeholder="What should we know?"',
          disabled === "On" && "disabled",
        ]),
      ),
    ),
  zoom: 1.2,
  keyboard: "Tab moves to it, and Enter starts a new line",
  colors: () => ["foreground", "input-background"],
  since: "0.1.0",
});
