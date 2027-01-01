import { Button, IconButton } from "@/components/ui/button";
import { showToast } from "@/components/ui/toast";

import { Ico } from "../../customizer/icons";
import { offOn } from "../on-off";
import { defineStage, file, iconImport, iconTag, tag, importOf } from "../stage";

const colors = {
  primary: ["primary-foreground", "primary"],
  secondary: ["secondary-foreground", "secondary"],
  ghost: ["foreground", "background"],
  destructive: ["destructive-foreground", "destructive"],
} as const;

export const button = defineStage({
  options: [
    {
      id: "variant",
      label: "Variant",
      side: "left",
      choices: ["primary", "secondary", "ghost", "destructive"],
      hint: "Use one primary button per view, and destructive for actions that remove something.",
    },
    {
      id: "icon",
      label: "Icon",
      side: "left",
      choices: ["None", "Before the text", "Icon only"],
      hint: "A button with only an icon is an IconButton. Its aria-label says what it does.",
    },
    {
      id: "size",
      label: "Size",
      side: "left",
      choices: ["sm", "md", "lg"],
      initial: "md",
      hint: "Medium suits most places. Use small in dense lists and toolbars.",
    },
    {
      id: "loading",
      label: "Loading",
      side: "right",
      choices: offOn,
      hint: "Set it while an action runs, so it can't be started twice.",
    },
    {
      id: "disabled",
      label: "Disabled",
      side: "right",
      choices: offOn,
      hint: "A disabled button can't explain itself. Where you can, leave it on and say what is missing.",
    },
  ],
  render: ({ variant, icon, size, loading, disabled }, small) => {
    const props = {
      variant,
      size,
      loading: loading === "On",
      disabled: disabled === "On",
      onClick: () => showToast({ id: "stage", title: "Button pressed" }),
    };
    if (icon === "Icon only")
      return (
        <IconButton {...props} className="self-center" aria-label="Save changes">
          <Ico name="save" />
        </IconButton>
      );
    return (
      <Button {...props} className="self-center">
        {icon !== "None" && <Ico name="save" />}
        {small ? "Save" : "Save changes"}
      </Button>
    );
  },
  code: ({ variant, icon, size, loading, disabled }, icons) => {
    const only = icon === "Icon only";
    const name = only ? "IconButton" : "Button";
    return file(
      [importOf(name), icon !== "None" && iconImport("save", icons)],
      tag(
        name,
        [
          only && 'aria-label="Save changes"',
          variant !== "primary" && `variant="${variant}"`,
          size !== "md" && `size="${size}"`,
          loading === "On" && "loading",
          disabled === "On" && "disabled",
        ],
        icon !== "None" && iconTag("save", icons),
        !only && "Save changes",
      ),
    );
  },
  conflict: ({ loading, disabled }) =>
    loading === "On" && disabled === "On"
      ? "A loading button already blocks clicks, so it doesn't need to be disabled too."
      : undefined,
  zoom: 1.6,
  keyboard: "Enter or Space presses it",
  colors: ({ variant }) => colors[variant],
  since: "0.1.0",
});
