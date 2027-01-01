import { Combobox } from "@/components/ui/combobox";

import { Ico } from "../../customizer/icons";
import { offOn } from "../on-off";
import { defineStage, file, iconImport, iconTag, importOf, tag } from "../stage";

const formats = [
  { value: "email", icon: "mail", label: "Email" },
  { value: "file", icon: "save", label: "File" },
] as const;

export const combobox = defineStage({
  options: [
    {
      id: "starts",
      label: "Starts with",
      side: "left",
      choices: ["Placeholder", "An option"],
      hint: "A picked option gets a button that clears it.",
    },
    {
      id: "icons",
      label: "Icons",
      side: "right",
      choices: ["None", "In every option"],
      hint: "They show in the list, beside the labels.",
      draw: (icons) => (
        <span aria-hidden="true" className="flex items-center gap-1 text-sm">
          {icons !== "None" && <Ico name="mail" />}
          Email
        </span>
      ),
    },
    { id: "disabled", label: "Disabled", side: "right", choices: offOn },
  ],
  render: ({ starts, icons, disabled }, small) => (
    <Combobox
      key={starts}
      aria-label="Send as"
      items={formats.map(({ icon, ...format }) =>
        icons === "None" ? format : { ...format, icon: <Ico name={icon} /> },
      )}
      placeholder="Type to search"
      defaultValue={starts === "An option" ? "email" : null}
      disabled={disabled === "On"}
      className={small ? "w-44" : "w-56 max-w-full"}
    />
  ),
  code: ({ starts, icons, disabled }, from) =>
    file(
      [
        importOf("Combobox", "Field"),
        icons !== "None" && iconImport("mail", from),
        icons !== "None" && iconImport("save", from),
      ],
      `const formats = [
${formats
  .map(
    ({ value, icon, label }) =>
      `  { value: "${value}", label: "${label}"${icons === "None" ? "" : `, icon: ${iconTag(icon, from)}`} },`,
  )
  .join("\n")}
];`,
      tag(
        "Field",
        ['label="Send as"'],
        tag("Combobox", [
          "items={formats}",
          starts === "Placeholder" ? 'placeholder="Type to search"' : 'defaultValue="email"',
          disabled === "On" && "disabled",
        ]),
      ),
    ),
  zoom: 1.35,
  keyboard: "Type to search, arrows move, Enter picks, Escape closes",
  colors: () => ["foreground", "input-background"],
  since: "0.8.0",
});
