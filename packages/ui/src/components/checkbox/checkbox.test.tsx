import { expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { Field } from "../field/field";
import { Checkbox } from "./checkbox";

it("is ticked by its label and by Space", async () => {
  const onCheckedChange = vi.fn();
  const screen = await render(<Checkbox onCheckedChange={onCheckedChange}>Updates</Checkbox>);
  const checkbox = screen.getByRole("checkbox", { name: "Updates" });

  await screen.getByText("Updates").click();
  await expect.element(checkbox).toBeChecked();
  expect(onCheckedChange).toHaveBeenCalledTimes(1);

  await checkbox.click();
  await userEvent.keyboard(" ");
  await expect.element(checkbox).toBeChecked();
  expect(onCheckedChange).toHaveBeenCalledTimes(3);
});

it("shows and announces the mixed state", async () => {
  const screen = await render(<Checkbox indeterminate>All files</Checkbox>);
  await expect
    .element(screen.getByRole("checkbox", { name: "All files" }))
    .toHaveAttribute("aria-checked", "mixed");
});

it("keeps its own label inside a Field with an error", async () => {
  const screen = await render(
    <Field error="Accept the terms to continue.">
      <Checkbox>I accept the terms</Checkbox>
    </Field>,
  );
  const checkbox = screen.getByRole("checkbox", { name: "I accept the terms" });
  await expect.element(checkbox).toHaveAccessibleDescription("Accept the terms to continue.");
});

it("is submitted with a form", async () => {
  const screen = await render(
    <form data-testid="form">
      <Checkbox name="updates" value="yes" defaultChecked>
        Updates
      </Checkbox>
    </form>,
  );
  const form = screen.getByTestId("form").element() as HTMLFormElement;
  expect(new FormData(form).get("updates")).toBe("yes");
});
