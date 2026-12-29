import { expect, it, vi } from "vitest";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../test/accessibility";
import { applyLook, looks } from "../../../test/themes";
import { IconButton } from "../button/button";
import { Field } from "../field/field";
import { Input } from "./input";

const icon = <svg viewBox="0 0 16 16" aria-hidden="true" />;

it("types when its icon is clicked, and still lets a button inside work", async () => {
  const onClear = vi.fn();
  const screen = await render(
    <Field label="Search">
      <Input
        start={icon}
        end={
          <IconButton size="sm" variant="ghost" aria-label="Clear" onClick={onClear}>
            {icon}
          </IconButton>
        }
      />
    </Field>,
  );
  const input = screen.getByRole("textbox", { name: "Search" });
  // The middle of the start icon.
  await input.click({ position: { x: 20, y: 20 } });
  await expect.element(input).toHaveFocus();

  await screen.getByRole("button", { name: "Clear" }).click();
  expect(onClear).toHaveBeenCalledOnce();
});

it.each(looks)("keeps text clear of what is inside it in $theme $palette $mode", async (look) => {
  applyLook(look);
  const screen = await render(
    <div className="bg-background p-4 text-foreground">
      <Field label="Search">
        <Input start={icon} end={icon} defaultValue="Text" className="w-48" />
      </Field>
    </div>,
  );
  const input = screen.getByRole("textbox").element();
  expect(input.getBoundingClientRect().width).toBe(192);
  const [start, end] = [...screen.container.querySelectorAll("svg")].map((svg) =>
    svg.getBoundingClientRect(),
  );
  const { left, right } = input.getBoundingClientRect();
  const { paddingLeft, paddingRight } = getComputedStyle(input);
  expect(start?.width).toBe(16);
  expect(start?.right).toBeLessThan(left + Number.parseFloat(paddingLeft));
  expect(end?.left).toBeGreaterThan(right - Number.parseFloat(paddingRight));
  await expectAccessible(screen.container);
});
