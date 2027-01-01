import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { offOn } from "../on-off";
import { DialogSketch } from "../sketches";
import { defineStage, file, tag, importOf } from "../stage";

const texts = {
  Normal: {
    action: "Publish",
    title: "Publish this page?",
    description: "Everyone with the link can read it.",
  },
  Destructive: {
    action: "Delete",
    title: "Delete this page?",
    description: "It's deleted for everyone. This can't be undone.",
  },
};

export const dialog = defineStage({
  options: [
    {
      id: "action",
      label: "Action",
      side: "left",
      choices: ["Normal", "Destructive"],
      hint: "Repeat the action on the button instead of writing OK.",
      draw: (action) => <DialogSketch text destructive={action === "Destructive"} />,
    },
    {
      id: "description",
      label: "Description",
      side: "right",
      choices: offOn,
      initial: "On",
      hint: "Say what will happen. Screen readers read it out with the title.",
      draw: (description) => <DialogSketch text={description === "On"} />,
    },
    {
      id: "width",
      label: "Width",
      side: "right",
      choices: ["Normal", "Wide"],
      hint: "Set a wider max-width with className, for example for a form.",
      draw: (width) => <DialogSketch text wide={width === "Wide"} />,
    },
  ],
  render: ({ action, description, width }) => {
    const text = texts[action];
    const variant = action === "Destructive" ? "destructive" : "primary";
    return (
      <Dialog>
        <DialogTrigger render={<Button variant={variant} />}>{text.action} page</DialogTrigger>
        <DialogContent {...(width === "Wide" && { className: "max-w-2xl" })}>
          <DialogTitle>{text.title}</DialogTitle>
          {description === "On" && <DialogDescription>{text.description}</DialogDescription>}
          <DialogFooter>
            <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
            <DialogClose render={<Button variant={variant} />}>{text.action}</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  },
  code: ({ action, description, width }) => {
    const text = texts[action];
    const button = action === "Destructive" ? '<Button variant="destructive" />' : "<Button />";
    return file(
      [
        importOf(
          "Button",
          "Dialog",
          "DialogClose",
          "DialogContent",
          description === "On" && "DialogDescription",
          "DialogFooter",
          "DialogTitle",
          "DialogTrigger",
        ),
      ],
      tag(
        "Dialog",
        [],
        tag("DialogTrigger", [`render={${button}}`], `${text.action} page`),
        tag(
          "DialogContent",
          [width === "Wide" && 'className="max-w-2xl"'],
          tag("DialogTitle", [], text.title),
          description === "On" && tag("DialogDescription", [], text.description),
          tag(
            "DialogFooter",
            [],
            tag("DialogClose", ['render={<Button variant="secondary" />}'], "Cancel"),
            tag("DialogClose", [`render={${button}}`], text.action),
          ),
        ),
      ),
    );
  },
  zoom: 1.5,
  keyboard: "Enter opens it, Escape closes it, and Tab stays inside",
  colors: () => ["surface-foreground", "surface"],
  since: "0.1.0",
});
