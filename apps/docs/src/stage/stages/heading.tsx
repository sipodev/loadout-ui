import { Heading } from "@/components/ui/heading";

import { TextSketch } from "../sketches";
import { defineStage, file, tag, importOf } from "../stage";

const levels = { "1": 1, "2": 2, "3": 3, "4": 4 } as const;

export const heading = defineStage({
  options: [
    {
      id: "level",
      label: "Level",
      side: "left",
      choices: ["1", "2", "3", "4"],
      initial: "2",
      hint: "Pick it by where the heading sits on the page. Screen reader users jump between levels.",
      draw: (level) => <TextSketch>{`h${level}`}</TextSketch>,
    },
    {
      id: "size",
      label: "Size",
      side: "right",
      choices: ["From the level", "sm", "md", "lg", "xl"],
      hint: "Set it only when the size that comes with the level doesn't fit.",
    },
  ],
  render: ({ level, size }, small) => (
    <Heading
      level={levels[level]}
      // Keeps it out of this page's outline.
      role="presentation"
      {...(size !== "From the level" && { size })}
    >
      {small ? "Title" : "Open tasks"}
    </Heading>
  ),
  code: ({ level, size }) =>
    file(
      [importOf("Heading")],
      tag(
        "Heading",
        [`level={${level}}`, size !== "From the level" && `size="${size}"`],
        "Open tasks",
      ),
    ),
  zoom: 1.5,
  keyboard: "Nothing, it is only text",
  colors: () => ["foreground", "background"],
  since: "0.2.0",
});
