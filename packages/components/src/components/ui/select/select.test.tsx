import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";
import { Select } from "./select";

const sizes = [
  { value: "s", label: "Small" },
  { value: "m", label: "Medium" },
  { value: "l", label: "Large", disabled: true },
  { value: "xl", label: "Extra large" },
] as const;

describe("Select", () => {
  it("shows the placeholder, then the label of the picked option", async () => {
    const onValueChange = vi.fn();
    const screen = await render(
      <Select
        aria-label="Size"
        items={sizes}
        placeholder="Pick a size"
        onValueChange={onValueChange}
      />,
    );
    const trigger = screen.getByRole("combobox", { name: "Size" });
    await expect.element(trigger).toHaveTextContent("Pick a size");

    await trigger.click();
    await screen.getByRole("option", { name: "Medium" }).click();

    await expect.element(trigger).toHaveTextContent("Medium");
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("m");
  });

  it("works with the keyboard and returns focus to the trigger", async () => {
    const screen = await render(<Select aria-label="Size" items={sizes} defaultValue="s" />);
    const trigger = screen.getByRole("combobox", { name: "Size" });
    (trigger.element() as HTMLElement).focus();

    await userEvent.keyboard("{Enter}");
    await expect.element(screen.getByRole("option", { name: "Small" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect.element(screen.getByRole("option", { name: "Medium" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");

    await expect.element(trigger).toHaveTextContent("Medium");
    await expect.element(trigger).toHaveFocus();
  });

  it("closes on Escape without changing the value", async () => {
    const screen = await render(<Select aria-label="Size" items={sizes} defaultValue="s" />);
    const trigger = screen.getByRole("combobox", { name: "Size" });
    await trigger.click();
    await expect.element(screen.getByRole("listbox")).toBeVisible();
    await userEvent.keyboard("{ArrowDown}{Escape}");

    await expect.element(screen.getByRole("listbox")).not.toBeInTheDocument();
    await expect.element(trigger).toHaveTextContent("Small");
  });

  it("can be controlled and is submitted with a form", async () => {
    const screen = await render(
      <form data-testid="form">
        <Select aria-label="Size" name="size" items={sizes} value="xl" />
      </form>,
    );
    const form = screen.getByTestId("form").element() as HTMLFormElement;
    expect(new FormData(form).get("size")).toBe("xl");
  });

  it.each(looks)("has no accessibility problems open in $theme $palette $mode", async (look) => {
    applyLook(look);
    const screen = await render(<Select aria-label="Size" items={sizes} defaultValue="s" />);
    await screen.getByRole("combobox").click();
    const listbox = screen.getByRole("listbox");
    await expect.element(listbox).toBeVisible();
    await expectAccessible(listbox.element());
  });
});
