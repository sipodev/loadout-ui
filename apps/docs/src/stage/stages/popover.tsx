import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

import { offOn } from "../on-off";
import { DialogSketch, PlacementSketch } from "../sketches";
import { defineStage, file, importOf, tag } from "../stage";

type Side = "bottom" | "top" | "left" | "right";
type Align = "start" | "center" | "end";

export const popover = defineStage({
  options: [
    {
      id: "side",
      label: "Side",
      side: "left",
      choices: ["bottom", "top", "left", "right"],
      hint: "Press the button to open it. It moves to the other side if there is no room.",
      draw: (side) => <PlacementSketch side={side as Side} />,
    },
    {
      id: "align",
      label: "Align",
      side: "left",
      choices: ["start", "center", "end"],
      initial: "center",
      hint: "The edge of the button that it lines up with.",
      draw: (align) => <PlacementSketch side="bottom" align={align as Align} />,
    },
    {
      id: "close",
      label: "Close button",
      side: "right",
      choices: offOn,
      hint: "Escape and a click outside close it too.",
      draw: (close) => (close === "On" ? <DialogSketch text /> : <PlacementSketch side="bottom" />),
    },
  ],
  render: ({ side, align, close }) => (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary" />}>Storage</PopoverTrigger>
      <PopoverContent side={side} align={align}>
        <PopoverTitle render={<p />}>Almost full</PopoverTitle>
        <PopoverDescription>You use 9 of 10 GB.</PopoverDescription>
        {close === "On" && (
          <PopoverClose render={<Button size="sm" className="mt-3" />}>Got it</PopoverClose>
        )}
      </PopoverContent>
    </Popover>
  ),
  code: ({ side, align, close }) =>
    file(
      [
        importOf(
          "Button",
          "Popover",
          close === "On" && "PopoverClose",
          "PopoverContent",
          "PopoverDescription",
          "PopoverTitle",
          "PopoverTrigger",
        ),
      ],
      tag(
        "Popover",
        [],
        tag("PopoverTrigger", ['render={<Button variant="secondary" />}'], "Storage"),
        tag(
          "PopoverContent",
          [side !== "bottom" && `side="${side}"`, align !== "center" && `align="${align}"`],
          tag("PopoverTitle", [], "Almost full"),
          tag("PopoverDescription", [], "You use 9 of 10 GB."),
          close === "On" &&
            tag("PopoverClose", ['render={<Button size="sm" className="mt-3" />}'], "Got it"),
        ),
      ),
    ),
  zoom: 1.5,
  keyboard: "Enter opens it, Tab moves inside, Escape closes",
  colors: () => ["surface-foreground", "surface"],
  since: "0.8.0",
});
