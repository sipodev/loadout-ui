import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

import { PlacementSketch, TextSketch } from "../sketches";
import { defineStage, file, tag, importOf } from "../stage";

type Side = "top" | "bottom" | "left" | "right";

export const tooltip = defineStage({
  options: [
    {
      id: "side",
      label: "Side",
      side: "left",
      choices: ["top", "bottom", "left", "right"],
      hint: "Point at the button to see it. It moves to another side if there is no room.",
      draw: (side) => <PlacementSketch side={side as Side} />,
    },
    {
      id: "delay",
      label: "Delay",
      side: "right",
      choices: ["0", "600", "1200"],
      initial: "600",
      hint: "How long the pointer rests before it opens, in milliseconds.",
      draw: (delay) => <TextSketch>{delay}</TextSketch>,
    },
  ],
  render: ({ side, delay }) => (
    <Tooltip content="Everyone with the link can read it" side={side} delay={Number(delay)}>
      <Button variant="secondary">Share</Button>
    </Tooltip>
  ),
  code: ({ side, delay }) =>
    file(
      [importOf("Button", "Tooltip")],
      tag(
        "Tooltip",
        [
          'content="Everyone with the link can read it"',
          side !== "top" && `side="${side}"`,
          delay !== "600" && `delay={${delay}}`,
        ],
        tag("Button", ['variant="secondary"'], "Share"),
      ),
    ),
  zoom: 1.5,
  keyboard: "Focus opens it, and Escape closes it",
  colors: () => ["foreground", "background"],
  since: "0.3.0",
});
