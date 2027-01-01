import { Input } from "@/components/ui/input";

import { Ico } from "../../customizer/icons";
import { offOn } from "../on-off";
import { defineStage, file, iconImport, iconTag, tag, importOf } from "../stage";

export const input = defineStage({
  options: [
    {
      id: "start",
      label: "Start",
      side: "left",
      choices: ["Empty", "Icon"],
      hint: "Keep the label, because an icon alone doesn't say what to fill in.",
    },
    {
      id: "end",
      label: "End",
      side: "right",
      choices: ["Empty", "Icon"],
      hint: "A small ghost IconButton fits here too, for example to clear a search.",
    },
    {
      id: "disabled",
      label: "Disabled",
      side: "right",
      choices: offOn,
      hint: "Say why it can't be changed, and who can change it.",
    },
  ],
  render: ({ start, end, disabled }, small) => (
    <Input
      type="email"
      aria-label="Email"
      autoComplete="off"
      placeholder={small ? "Email" : "ada@example.com"}
      disabled={disabled === "On"}
      start={start === "Icon" && <Ico name="mail" />}
      end={end === "Icon" && <Ico name="save" />}
      className={small ? "w-32" : "w-64 max-w-full"}
    />
  ),
  code: ({ start, end, disabled }, icons) =>
    file(
      [
        importOf("Field", "Input"),
        start === "Icon" && iconImport("mail", icons),
        end === "Icon" && iconImport("save", icons),
      ],
      tag(
        "Field",
        ['label="Email"'],
        tag("Input", [
          'type="email"',
          'placeholder="ada@example.com"',
          start === "Icon" && `start={${iconTag("mail", icons)}}`,
          end === "Icon" && `end={${iconTag("save", icons)}}`,
          disabled === "On" && "disabled",
        ]),
      ),
    ),
  zoom: 1.3,
  keyboard: "Tab moves to it, and typing fills it in",
  colors: () => ["foreground", "input-background"],
  since: "0.1.0",
});
