import { expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";
import { Field } from "../field";
import { Form, FormSubmit } from "../form";
import { RadioGroup } from "./radio-group";

const plans = [
  { value: "free", label: "Free", description: "For one person." },
  { value: "team", label: "Team" },
  { value: "old", label: "Old plan", disabled: true },
] as const;

it("picks an option by its label and with the arrow keys", async () => {
  const onValueChange = vi.fn();
  const screen = await render(
    <RadioGroup aria-label="Plan" items={plans} onValueChange={onValueChange} />,
  );
  await expect.element(screen.getByRole("radiogroup", { name: "Plan" })).toBeVisible();
  const free = screen.getByRole("radio", { name: "Free" });
  await expect.element(free).toHaveAccessibleDescription("For one person.");

  await screen.getByText("Free").click();
  await expect.element(free).toBeChecked();
  await free.click();
  await userEvent.keyboard("{ArrowDown}");
  await expect.element(screen.getByRole("radio", { name: "Team" })).toBeChecked();
  await expect.element(free).not.toBeChecked();
  expect(onValueChange.mock.calls).toEqual([["free"], ["team"]]);
  await expect.element(screen.getByRole("radio", { name: "Old plan" })).toBeDisabled();
});

it("takes its name and error from a Field, and keeps the options' own names", async () => {
  const screen = await render(
    <Field label="Plan" error="Pick a plan.">
      <RadioGroup items={plans} />
    </Field>,
  );
  await expect
    .element(screen.getByRole("radiogroup", { name: "Plan" }))
    .toHaveAccessibleDescription("Pick a plan.");
  await expect.element(screen.getByRole("radio", { name: "Team" })).toBeVisible();
  await expect.element(screen.getByRole("radio", { name: "Free" })).toBeVisible();
});

it("is checked and submitted by a Form", async () => {
  const onFormSubmit = vi.fn();
  const screen = await render(
    <Form onFormSubmit={(values) => onFormSubmit(values)}>
      <Field name="plan" label="Plan">
        <RadioGroup items={plans} required />
      </Field>
      <FormSubmit>Save</FormSubmit>
    </Form>,
  );
  const save = screen.getByRole("button", { name: "Save" });
  await save.click();
  await expect.element(screen.getByRole("radio", { name: "Free" })).toHaveFocus();
  expect(onFormSubmit).not.toHaveBeenCalled();

  await screen.getByText("Team").click();
  await save.click();
  await expect.poll(() => onFormSubmit.mock.calls).toEqual([[{ plan: "team" }]]);
});

it.each(looks)("has no accessibility problems in $theme $palette $mode", async (look) => {
  applyLook(look);
  const screen = await render(
    <main className="bg-background p-4 text-foreground">
      <Field label="Plan" error="Pick another plan.">
        <RadioGroup items={plans} defaultValue="free" />
      </Field>
    </main>,
  );
  await expectAccessible(screen.container);
});
