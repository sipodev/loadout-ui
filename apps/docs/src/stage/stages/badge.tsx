import { Badge } from "@/components/ui/badge";

import { Ico } from "../../customizer/icons";
import { defineStage, file, iconImport, iconTag, tag, importOf } from "../stage";

const colors = {
  primary: ["primary-foreground", "primary"],
  secondary: ["secondary-foreground", "secondary"],
  outline: ["foreground", "background"],
  destructive: ["destructive-foreground", "destructive"],
} as const;

export const badge = defineStage({
  options: [
    {
      id: "variant",
      label: "Variant",
      side: "left",
      choices: ["primary", "secondary", "outline", "destructive"],
      initial: "secondary",
      hint: "Say the status in words, so the colour is never the only sign of it.",
    },
    {
      id: "icon",
      label: "Icon",
      side: "right",
      choices: ["None", "Before the text"],
      hint: "An icon takes the size that fits the text.",
    },
  ],
  render: ({ variant, icon }, small) => (
    <Badge variant={variant}>
      {icon !== "None" && <Ico name="save" />}
      {small ? "New" : "Draft saved"}
    </Badge>
  ),
  code: ({ variant, icon }, icons) =>
    file(
      [importOf("Badge"), icon !== "None" && iconImport("save", icons)],
      tag(
        "Badge",
        [variant !== "secondary" && `variant="${variant}"`],
        icon !== "None" && iconTag("save", icons),
        "Draft saved",
      ),
    ),
  zoom: 1.6,
  keyboard: "Nothing, it is only text",
  colors: ({ variant }) => colors[variant],
  since: "0.6.0",
});
