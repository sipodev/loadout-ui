import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Ico } from "../../customizer/icons";
import { offOn } from "../on-off";
import { TextSketch } from "../sketches";
import { defineStage, file, iconImport, iconTag, importOf, tag } from "../stage";

const sections = [
  { value: "email", icon: "mail", title: "Email", text: "One message a day." },
  { value: "backup", icon: "save", title: "Backups", text: "Every night at two." },
] as const;

export const accordion = defineStage({
  options: [
    {
      id: "multiple",
      label: "Several open",
      side: "left",
      choices: offOn,
      hint: "Turn it on when people compare sections.",
      draw: (on) => <TextSketch>{on === "On" ? "1 + 2" : "1"}</TextSketch>,
    },
    {
      id: "starts",
      label: "Starts",
      side: "left",
      choices: ["Closed", "First open"],
      hint: "Open the section most people need.",
    },
    { id: "icons", label: "Icons", side: "right", choices: ["None", "In the titles"] },
  ],
  render: ({ multiple, starts, icons }, small) => (
    <Accordion
      key={`${multiple} ${starts}`}
      multiple={multiple === "On"}
      defaultValue={starts === "Closed" ? [] : ["email"]}
      className={small ? "w-44" : "min-h-34 w-72 max-w-full"}
      // After the page's title and the stage.
      level={2}
    >
      {sections.slice(0, small ? 1 : 2).map(({ value, icon, title, text }) => (
        <AccordionItem key={value} value={value}>
          <AccordionTrigger>
            {icons !== "None" && <Ico name={icon} />}
            {title}
          </AccordionTrigger>
          <AccordionPanel>{text}</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  ),
  code: ({ multiple, starts, icons }, from) =>
    file(
      [
        importOf("Accordion", "AccordionItem", "AccordionPanel", "AccordionTrigger"),
        icons !== "None" && iconImport("mail", from),
        icons !== "None" && iconImport("save", from),
      ],
      tag(
        "Accordion",
        [multiple === "On" && "multiple", starts !== "Closed" && 'defaultValue={["email"]}'],
        ...sections.map(({ value, icon, title, text }) =>
          tag(
            "AccordionItem",
            [`value="${value}"`],
            tag("AccordionTrigger", [], icons !== "None" && iconTag(icon, from), title),
            tag("AccordionPanel", [], text),
          ),
        ),
      ),
    ),
  zoom: 1.2,
  keyboard: "Enter or Space opens and closes, Tab moves on",
  colors: () => ["foreground", "background"],
  since: "0.8.0",
});
