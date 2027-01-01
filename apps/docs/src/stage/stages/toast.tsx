import { Button } from "@/components/ui/button";
import { showToast } from "@/components/ui/toast";

import { Ico } from "../../customizer/icons";
import { offOn } from "../on-off";
import { DialogSketch, TextSketch } from "../sketches";
import { defineStage, file, importOf } from "../stage";

const texts = {
  Plain: { title: "Export started", description: "It takes about a minute." },
  Success: { title: "Project saved", description: "Everyone on your team can see it now." },
  Error: { title: "The file wasn't uploaded", description: "It's larger than 10 MB." },
};

const types = { Plain: undefined, Success: "success", Error: "error" } as const;

export const toast = defineStage({
  options: [
    {
      id: "type",
      label: "Type",
      side: "left",
      choices: ["Plain", "Success", "Error"],
      hint: "Press the button to see it. Errors stay until they're closed.",
      draw: (type) =>
        type === "Plain" ? (
          <TextSketch>Text</TextSketch>
        ) : (
          <Ico name={type === "Error" ? "alert" : "check"} className="size-6" />
        ),
    },
    {
      id: "description",
      label: "Description",
      side: "right",
      choices: offOn,
      hint: "More detail, or how to fix what went wrong.",
      draw: (description) => <DialogSketch text={description === "On"} wide />,
    },
    {
      id: "action",
      label: "Action",
      side: "right",
      choices: offOn,
      hint: "A message with a button stays for 10 seconds.",
      draw: (action) => <TextSketch>{action === "On" ? "Undo" : "None"}</TextSketch>,
    },
  ],
  render: ({ type, description, action }) => {
    const text = texts[type];
    const kind = types[type];
    return (
      <Button
        onClick={() =>
          showToast({
            id: "stage",
            title: text.title,
            ...(kind && { type: kind }),
            ...(description === "On" && { description: text.description }),
            ...(action === "On" && {
              action: { label: "Undo", onClick: () => showToast({ title: "Undone" }) },
            }),
          })
        }
      >
        Show message
      </Button>
    );
  },
  code: ({ type, description, action }) => {
    const text = texts[type];
    const kind = types[type];
    const lines = [
      kind && `type: "${kind}"`,
      `title: "${text.title}"`,
      description === "On" && `description: "${text.description}"`,
      action === "On" && 'action: { label: "Undo", onClick: undo }',
    ].filter((line) => typeof line === "string");
    const short = `showToast({ ${lines.join(", ")} });`;
    return file(
      [importOf("showToast")],
      short.length <= 72
        ? short
        : `showToast({\n${lines.map((line) => `  ${line},\n`).join("")}});`,
    );
  },
  zoom: 1.5,
  keyboard: "F6 moves to the messages",
  colors: () => ["surface-foreground", "surface"],
  since: "0.3.0",
});
