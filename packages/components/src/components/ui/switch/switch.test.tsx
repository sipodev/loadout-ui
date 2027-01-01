import { expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";
import { Field } from "../field";
import { Switch } from "./switch";

it("is turned on and off by its label and by Space", async () => {
  const onCheckedChange = vi.fn();
  const screen = await render(<Switch onCheckedChange={onCheckedChange}>Reminders</Switch>);
  const control = screen.getByRole("switch", { name: "Reminders" });

  await screen.getByText("Reminders").click();
  await expect.element(control).toBeChecked();
  await control.click();
  await expect.element(control).not.toBeChecked();
  await userEvent.keyboard(" ");
  await expect.element(control).toBeChecked();
  expect(onCheckedChange).toHaveBeenCalledTimes(3);
});

it("is submitted with a form", async () => {
  const screen = await render(
    <form data-testid="form">
      <Switch name="reminders" defaultChecked>
        Reminders
      </Switch>
    </form>,
  );
  const form = screen.getByTestId("form").element() as HTMLFormElement;
  expect(new FormData(form).get("reminders")).toBe("on");
});

it.each(looks)("fits its thumb and is accessible in $theme $palette $mode", async (look) => {
  applyLook(look);
  const screen = await render(
    <main className="bg-background p-4 text-foreground">
      <Switch>Off</Switch>
      <Field description="Every morning.">
        <Switch defaultChecked>On</Switch>
      </Field>
    </main>,
  );
  const gaps = ["Off", "On"].map((name) => {
    const track = screen.getByRole("switch", { name }).element();
    const outer = track.getBoundingClientRect();
    const thumb = track.firstElementChild!.getBoundingClientRect();
    return [thumb.left - outer.left, outer.right - thumb.right];
  });
  // The space in front of the thumb when off is the space behind it when on.
  expect(gaps[0]![0]).toBeCloseTo(gaps[1]![1]!, 1);
  expect(gaps[1]![0]).toBeCloseTo(gaps[0]![1]!, 1);
  await expectAccessible(screen.container);
});
