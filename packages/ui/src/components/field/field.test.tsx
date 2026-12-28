import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../test/accessibility";
import { applyLook, looks } from "../../../test/themes";
import { Checkbox } from "../checkbox/checkbox";
import { Input } from "../input/input";
import { Select } from "../select/select";
import { Textarea } from "../textarea/textarea";
import { Field } from "./field";

const colours = [{ value: "red", label: "Red" }];

const controls = [
  { name: "Input", role: "textbox", control: <Input /> },
  { name: "Textarea", role: "textbox", control: <Textarea /> },
  { name: "Select", role: "combobox", control: <Select items={colours} /> },
  { name: "Checkbox", role: "checkbox", control: <Checkbox /> },
] as const;

describe.each(controls)("Field around $name", ({ role, control }) => {
  it("connects the label, description and error", async () => {
    const screen = await render(
      <Field label="Name" description="Shown to your team." error="Enter a name.">
        {control}
      </Field>,
    );
    const element = screen.getByRole(role, { name: "Name" });
    await expect.element(element).toHaveAccessibleDescription("Shown to your team. Enter a name.");
    await expect.element(element).toHaveAttribute("aria-invalid", "true");
  });

  it("is valid without an error", async () => {
    const screen = await render(<Field label="Name">{control}</Field>);
    await expect
      .element(screen.getByRole(role, { name: "Name" }))
      .not.toHaveAttribute("aria-invalid", "true");
  });

  it("disables the control", async () => {
    const screen = await render(
      <Field label="Name" disabled>
        {control}
      </Field>,
    );
    await expect.element(screen.getByRole(role, { name: "Name" })).toBeDisabled();
  });
});

it("focuses the input when its label is clicked", async () => {
  const screen = await render(
    <Field label="Name">
      <Input />
    </Field>,
  );
  await screen.getByText("Name").click();
  await expect.element(screen.getByRole("textbox")).toHaveFocus();
});

it.each(looks)("has no accessibility problems in $theme $palette $mode", async (look) => {
  applyLook(look);
  const screen = await render(
    <main className="bg-background p-4 text-foreground">
      <Field label="Name" description="Shown to your team." error="Enter a name.">
        <Input placeholder="Ada Lovelace" />
      </Field>
      <Field label="Notes">
        <Textarea defaultValue="Some notes" />
      </Field>
      <Field label="Colour">
        <Select items={colours} placeholder="Pick a colour" />
      </Field>
      <Checkbox defaultChecked>Send me updates</Checkbox>
    </main>,
  );
  await expectAccessible(screen.container);
});
