import { RadioGroup } from "@/components/ui/radio-group";

import { offOn } from "../on-off";
import { defineStage, file, tag, importOf } from "../stage";

const plans = [
  { value: "free", label: "Free", description: "Up to 3 projects" },
  { value: "team", label: "Team", description: "Unlimited projects" },
];

export const radioGroup = defineStage({
  options: [
    {
      id: "descriptions",
      label: "Descriptions",
      side: "left",
      choices: offOn,
      hint: "They help people compare the options.",
    },
    {
      id: "layout",
      label: "Layout",
      side: "right",
      choices: ["Column", "Row"],
      hint: "Short options can sit side by side.",
    },
    {
      id: "disabled",
      label: "Disabled",
      side: "right",
      choices: offOn,
      hint: "To turn off one option, set disabled on its item instead.",
    },
  ],
  render: ({ descriptions, layout, disabled }) => (
    <RadioGroup
      aria-label="Plan"
      items={descriptions === "On" ? plans : plans.map(({ value, label }) => ({ value, label }))}
      defaultValue="free"
      disabled={disabled === "On"}
      {...(layout === "Row" && { className: "flex-row flex-wrap gap-x-6" })}
    />
  ),
  code: ({ descriptions, layout, disabled }) =>
    file(
      [importOf("Field", "RadioGroup")],
      `const plans = [\n${plans
        .map(
          ({ value, label, description }) =>
            `  { value: "${value}", label: "${label}"${descriptions === "On" ? `, description: "${description}"` : ""} },\n`,
        )
        .join("")}];`,
      tag(
        "Field",
        ['label="Plan"'],
        tag("RadioGroup", [
          "items={plans}",
          'defaultValue="free"',
          disabled === "On" && "disabled",
          layout === "Row" && 'className="flex-row flex-wrap gap-x-6"',
        ]),
      ),
    ),
  zoom: 1.3,
  keyboard: "Tab moves to it, and arrows pick an option",
  colors: () => ["foreground", "background"],
  since: "0.3.0",
});
