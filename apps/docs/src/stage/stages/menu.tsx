import { Button } from "@/components/ui/button";
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@/components/ui/menu";
import { showToast } from "@/components/ui/toast";

import { Ico } from "../../customizer/icons";
import { PlacementSketch } from "../sketches";
import { defineStage, file, iconImport, iconTag, tag, importOf } from "../stage";

type Side = "bottom" | "top" | "left" | "right";
type Align = "start" | "center" | "end";

export const menu = defineStage({
  options: [
    {
      id: "side",
      label: "Side",
      side: "left",
      choices: ["bottom", "top", "left", "right"],
      hint: "Press the button to open the menu. It moves to another side if there is no room.",
      draw: (side) => <PlacementSketch side={side as Side} align="start" />,
    },
    {
      id: "align",
      label: "Align",
      side: "left",
      choices: ["start", "center", "end"],
      hint: "The edge of the button that the menu lines up with.",
      draw: (align) => <PlacementSketch side="bottom" align={align as Align} />,
    },
    {
      id: "icons",
      label: "Icons",
      side: "right",
      choices: ["None", "On every item"],
      hint: "Give every action an icon or none, so the text lines up.",
      draw: (icons) =>
        icons === "None" ? (
          <span aria-hidden="true" className="text-sm">
            Save
          </span>
        ) : (
          <span aria-hidden="true" className="flex items-center gap-1 text-sm">
            <Ico name="save" />
            Save
          </span>
        ),
    },
  ],
  render: ({ side, align, icons }) => (
    <Menu>
      <MenuTrigger render={<Button variant="secondary" />}>Project actions</MenuTrigger>
      <MenuContent side={side} align={align}>
        <MenuItem onClick={() => showToast({ title: "Project saved" })}>
          {icons !== "None" && <Ico name="save" />}
          Save
        </MenuItem>
        <MenuSeparator />
        <MenuItem destructive onClick={() => showToast({ title: "Project deleted" })}>
          {icons !== "None" && <Ico name="trash" />}
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  ),
  code: ({ side, align, icons }, from) =>
    file(
      [
        importOf("Button", "Menu", "MenuContent", "MenuItem", "MenuSeparator", "MenuTrigger"),
        icons !== "None" && iconImport("save", from),
        icons !== "None" && iconImport("trash", from),
      ],
      tag(
        "Menu",
        [],
        tag("MenuTrigger", ['render={<Button variant="secondary" />}'], "Project actions"),
        tag(
          "MenuContent",
          [side !== "bottom" && `side="${side}"`, align !== "start" && `align="${align}"`],
          tag("MenuItem", ["onClick={save}"], icons !== "None" && iconTag("save", from), "Save"),
          "<MenuSeparator />",
          tag(
            "MenuItem",
            ["destructive", "onClick={remove}"],
            icons !== "None" && iconTag("trash", from),
            "Delete",
          ),
        ),
      ),
    ),
  zoom: 1.5,
  keyboard: "Enter opens it, arrows move, letters jump, Escape closes",
  colors: () => ["surface-foreground", "surface"],
  since: "0.3.0",
});
