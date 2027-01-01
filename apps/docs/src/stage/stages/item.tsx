import { Button } from "@/components/ui/button";
import { Item } from "@/components/ui/item";

import { Ico } from "../../customizer/icons";
import { offOn } from "../on-off";
import { defineStage, file, iconImport, iconTag, importOf, tag } from "../stage";

export const item = defineStage({
  options: [
    {
      id: "variant",
      label: "Variant",
      side: "left",
      choices: ["plain", "outline"],
      hint: "Use outline for an item on its own, and plain in a list with lines.",
    },
    {
      id: "media",
      label: "Media",
      side: "left",
      choices: ["None", "Icon"],
      initial: "Icon",
      hint: "An icon, or an img for a photo.",
    },
    { id: "description", label: "Description", side: "right", choices: offOn, initial: "On" },
    {
      id: "action",
      label: "Action",
      side: "right",
      choices: ["None", "Button"],
      initial: "Button",
      hint: "Any control fits here, such as a Switch or a Menu.",
    },
  ],
  render: ({ variant, media, description, action }, small) => (
    <Item
      variant={variant}
      media={media === "Icon" && <Ico name="mail" />}
      title="Newsletter"
      description={description === "On" && "Every Friday"}
      action={
        action === "Button" && (
          <Button size="sm" variant="secondary">
            Edit
          </Button>
        )
      }
      className={small ? "" : "w-80 max-w-full"}
    />
  ),
  code: ({ variant, media, description, action }, from) =>
    file(
      [
        importOf(action === "Button" && "Button", "Item"),
        media === "Icon" && iconImport("mail", from),
      ],
      tag("Item", [
        variant === "outline" && 'variant="outline"',
        media === "Icon" && `media={${iconTag("mail", from)}}`,
        'title="Newsletter"',
        description === "On" && 'description="Every Friday"',
        action === "Button" &&
          `action={
  <Button size="sm" variant="secondary">
    Edit
  </Button>
}`,
      ]),
    ),
  zoom: 1.2,
  keyboard: "Tab reaches its link and its action",
  colors: ({ variant }) =>
    variant === "outline" ? ["surface-foreground", "surface"] : ["foreground", "background"],
  since: "0.8.0",
});
