import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import { offOn } from "../on-off";
import { defineStage, file, tag, importOf } from "../stage";

const controls = {
  Input: <Input />,
  Textarea: <Textarea rows={2} />,
  Select: <Select items={[{ value: "ada", label: "Ada" }]} placeholder="Pick one" />,
};

export const field = defineStage({
  options: [
    {
      id: "control",
      label: "Control",
      side: "left",
      choices: ["Input", "Textarea", "Select"],
      hint: "It also takes a Checkbox, a RadioGroup or a Switch.",
    },
    {
      id: "description",
      label: "Description",
      side: "left",
      choices: offOn,
      hint: "For help people need while they type. A placeholder disappears as soon as they start.",
    },
    {
      id: "error",
      label: "Error",
      side: "right",
      choices: offOn,
      hint: "Say what is wrong and how to fix it.",
    },
    {
      id: "disabled",
      label: "Disabled",
      side: "right",
      choices: offOn,
      hint: "Use the description to say why it can't be changed.",
    },
  ],
  render: ({ control, description, error, disabled }, small) => (
    <Field
      label="Owner"
      className={small ? "w-36" : "w-64 max-w-full"}
      disabled={disabled === "On"}
      {...(description === "On" && { description: "Gets the emails." })}
      {...(error === "On" && { error: "Add an owner." })}
    >
      {controls[control]}
    </Field>
  ),
  code: ({ control, description, error, disabled }) =>
    file(
      [importOf("Field", control)],
      control === "Select" && 'const people = [{ value: "ada", label: "Ada" }];',
      tag(
        "Field",
        [
          'label="Owner"',
          description === "On" && 'description="Gets the emails."',
          error === "On" && 'error="Add an owner."',
          disabled === "On" && "disabled",
        ],
        {
          Input: "<Input />",
          Textarea: "<Textarea rows={2} />",
          Select: '<Select items={people} placeholder="Pick one" />',
        }[control],
      ),
    ),
  zoom: 1.2,
  keyboard: "The label, help and error are read out with the control",
  colors: ({ error }) =>
    error === "On" ? ["destructive-text", "background"] : ["foreground", "background"],
  since: "0.1.0",
});
