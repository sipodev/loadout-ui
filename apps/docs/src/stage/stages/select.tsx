import { Select } from "@/components/ui/select";

import { Ico } from "../../customizer/icons";
import { offOn } from "../on-off";
import { defineStage, file, iconImport, iconTag, tag, importOf } from "../stage";

export const select = defineStage({
  options: [
    {
      id: "starts",
      label: "Starts with",
      side: "left",
      choices: ["Placeholder", "An option"],
      hint: "Start with an option when one suits most people.",
    },
    {
      id: "icons",
      label: "Icons",
      side: "right",
      choices: ["None", "In every option"],
      hint: "A label can hold an icon beside its text.",
    },
    {
      id: "disabled",
      label: "Disabled",
      side: "right",
      choices: offOn,
      hint: "To turn off one option, set disabled on its item instead.",
    },
  ],
  render: ({ starts, icons, disabled }, small) => {
    const label = (icon: "mail" | "save", text: string) =>
      icons === "None" ? (
        text
      ) : (
        <span className="flex items-center gap-2">
          <Ico name={icon} />
          {text}
        </span>
      );
    return (
      <Select
        key={starts}
        aria-label="Send as"
        items={[
          { value: "email", label: label("mail", "Email") },
          { value: "file", label: label("save", "File") },
        ]}
        placeholder="Pick one"
        defaultValue={starts === "An option" || (small && icons !== "None") ? "email" : null}
        disabled={disabled === "On"}
        className={small ? "w-32" : "w-52 max-w-full"}
      />
    );
  },
  code: ({ starts, icons, disabled }, from) => {
    const item = (value: string, icon: "mail" | "save", text: string) =>
      icons === "None"
        ? `  { value: "${value}", label: "${text}" },`
        : `  {
    value: "${value}",
    label: (
      <span className="flex items-center gap-2">
        ${iconTag(icon, from)}
        ${text}
      </span>
    ),
  },`;
    return file(
      [
        importOf("Field", "Select"),
        icons !== "None" && iconImport("mail", from),
        icons !== "None" && iconImport("save", from),
      ],
      `const formats = [
${item("email", "mail", "Email")}
${item("file", "save", "File")}
];`,
      tag(
        "Field",
        ['label="Send as"'],
        tag("Select", [
          "items={formats}",
          starts === "Placeholder" ? 'placeholder="Pick one"' : 'defaultValue="email"',
          disabled === "On" && "disabled",
        ]),
      ),
    );
  },
  zoom: 1.35,
  keyboard: "Enter opens it, arrows move, letters jump, Escape closes",
  colors: () => ["foreground", "input-background"],
  since: "0.1.0",
});
