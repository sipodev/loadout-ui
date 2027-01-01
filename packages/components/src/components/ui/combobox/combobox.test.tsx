import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";

import { Field } from "../field";
import { Form, FormSubmit } from "../form";
import { Combobox } from "./combobox";

const cities = [
  { value: "lj", label: "Ljubljana" },
  { value: "li", label: "Lisbon" },
  { value: "be", label: "Berlin", disabled: true },
  { value: "os", label: "Oslo" },
] as const;

describe("Combobox", () => {
  it("narrows the list while typing, and picks with the keyboard", async () => {
    const onValueChange = vi.fn();
    const onSearch = vi.fn();
    const screen = await render(
      <Field label="City">
        <Combobox items={cities} onValueChange={onValueChange} onSearch={onSearch} />
      </Field>,
    );
    const box = screen.getByRole("combobox", { name: "City" });
    await box.click();
    await expect.poll(() => screen.getByRole("option").all()).toHaveLength(4);
    await userEvent.keyboard("lis");
    await expect.poll(() => screen.getByRole("option").all()).toHaveLength(1);
    await userEvent.keyboard("{Enter}");
    await expect.element(box).toHaveValue("Lisbon");
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("li");
    expect(onSearch.mock.lastCall).toEqual(["lis"]);
  });

  it("says when nothing matches, and goes back to the picked option", async () => {
    const screen = await render(
      <Combobox aria-label="City" items={cities} defaultValue="os" emptyText="No such city" />,
    );
    const box = screen.getByRole("combobox");
    await expect.element(box).toHaveValue("Oslo");
    await box.fill("xyz");
    await expect.element(screen.getByText("No such city")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await userEvent.tab();
    await expect.element(screen.getByText("No such city")).not.toBeInTheDocument();
  });

  it("can be emptied", async () => {
    const onValueChange = vi.fn();
    const screen = await render(
      <Combobox aria-label="City" items={cities} defaultValue="os" onValueChange={onValueChange} />,
    );
    await screen.getByRole("button", { name: "Clear" }).click();
    await expect.element(screen.getByRole("combobox")).toHaveValue("");
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(null);
  });

  it("gives its value to a Form", async () => {
    const onFormSubmit = vi.fn();
    const screen = await render(
      <Form onFormSubmit={onFormSubmit}>
        <Field label="City" name="city">
          <Combobox items={cities} required />
        </Field>
        <FormSubmit>Save</FormSubmit>
      </Form>,
    );
    await screen.getByRole("button", { name: "Save" }).click();
    const box = screen.getByRole("combobox", { name: "City" });
    await expect.element(box).toHaveFocus();
    expect(onFormSubmit).not.toHaveBeenCalled();
    await box.fill("osl");
    await screen.getByRole("option", { name: "Oslo" }).click();
    await screen.getByRole("button", { name: "Save" }).click();
    await vi.waitFor(() => expect(onFormSubmit).toHaveBeenCalledOnce());
    expect(onFormSubmit.mock.lastCall?.[0]).toEqual({ city: "os" });
  });

  it.each(looks)("has no accessibility problems open in $theme $palette $mode", async (look) => {
    applyLook(look);
    const screen = await render(<Combobox aria-label="City" items={cities} defaultValue="lj" />);
    await screen.getByRole("button", { name: "Show options" }).click();
    const listbox = screen.getByRole("listbox");
    await expect.element(listbox).toBeVisible();
    await expectAccessible(listbox.element());
  });
});
