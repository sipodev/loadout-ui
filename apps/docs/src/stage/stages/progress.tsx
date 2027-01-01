import { Progress } from "@/components/ui/progress";

import { defineStage, file, tag, importOf } from "../stage";

const values = { "0": 0, "40": 40, "100": 100, Unknown: null } as const;
const blocks = { None: undefined, "5": 5, "10": 10 } as const;

export const progress = defineStage({
  options: [
    {
      id: "value",
      label: "Value",
      side: "left",
      choices: ["0", "40", "100", "Unknown"],
      initial: "40",
      hint: "Put the number in text beside it, for people who can't judge the bar.",
    },
    {
      id: "segments",
      label: "Segments",
      side: "right",
      choices: ["None", "5", "10"],
      hint: "Suits a game's health bar or a deploy in steps.",
    },
  ],
  render: ({ value, segments }, small) => {
    const count = blocks[segments];
    return (
      <Progress
        aria-label="Upload"
        value={values[value]}
        {...(count !== undefined && { segments: count })}
        className={small ? "w-24" : "w-64 max-w-full"}
      />
    );
  },
  code: ({ value, segments }) =>
    file(
      [importOf("Progress")],
      tag("Progress", [
        'aria-label="Upload"',
        `value={${value === "Unknown" ? "null" : value}}`,
        segments !== "None" && `segments={${segments}}`,
      ]),
    ),
  zoom: 1.4,
  keyboard: "Nothing, it only shows a value",
  colors: () => ["foreground", "background"],
  since: "0.6.0",
});
