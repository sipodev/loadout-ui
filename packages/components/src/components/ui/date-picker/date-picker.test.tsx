import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";

import { Field } from "../field";
import { Form, FormSubmit } from "../form";
import { DatePicker } from "./date-picker";

describe("DatePicker", () => {
  it("reads a typed date, and shows it with the month as a word", async () => {
    const onValueChange = vi.fn();
    const screen = await render(
      <Field label="Start">
        <DatePicker locale="de" onValueChange={onValueChange} />
      </Field>,
    );
    const box = screen.getByRole("textbox", { name: "Start" });
    await box.fill("31.1.2027");
    await userEvent.tab();
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("2027-01-31");
    await expect.element(box).toHaveValue("31. Jan. 2027");

    await box.fill("");
    await userEvent.tab();
    expect(onValueChange).toHaveBeenLastCalledWith(null);
  });

  it("picks a date from the calendar, and gives focus back", async () => {
    const screen = await render(
      <DatePicker aria-label="Start" locale="en-GB" defaultValue="2027-01-15" />,
    );
    const open = screen.getByRole("button", { name: "Pick a date" });
    await open.click();
    await expect
      .element(screen.getByRole("button", { name: /^Friday,? 15 January 2027$/ }))
      .toHaveFocus();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect.element(screen.getByRole("dialog")).not.toBeInTheDocument();
    await expect.element(screen.getByRole("textbox")).toHaveValue("22 Jan 2027");
    await expect.element(open).toHaveFocus();
  });

  it("opens from the text box with the keyboard", async () => {
    const screen = await render(<DatePicker aria-label="Start" />);
    await screen.getByRole("textbox").click();
    await userEvent.keyboard("{Alt>}{ArrowDown}{/Alt}");
    await expect.element(screen.getByRole("dialog", { name: "Pick a date" })).toBeVisible();
  });

  it("keeps text it can't read, and a date people can't pick, and marks both", async () => {
    const onValueChange = vi.fn();
    const screen = await render(
      <DatePicker
        aria-label="Start"
        locale="en-US"
        defaultValue="2027-01-15"
        min="2027-01-01"
        onValueChange={onValueChange}
      />,
    );
    const box = screen.getByRole("textbox");
    await box.fill("soon");
    await userEvent.tab();
    await expect.element(box).toHaveValue("soon");
    await expect.element(box).toHaveAttribute("aria-invalid", "true");
    expect(onValueChange).toHaveBeenLastCalledWith(null);

    await box.fill("12/31/2026");
    await userEvent.tab();
    await expect.element(box).toHaveAttribute("aria-invalid", "true");
    await box.fill("1/2/2027");
    await userEvent.tab();
    await expect.element(box).not.toHaveAttribute("aria-invalid");
    expect(onValueChange).toHaveBeenLastCalledWith("2027-01-02");
  });

  it("has the date as soon as the year is complete", async () => {
    const onValueChange = vi.fn();
    const screen = await render(
      <DatePicker aria-label="Start" locale="en-US" onValueChange={onValueChange} />,
    );
    const box = screen.getByRole("textbox");
    await box.click();
    await userEvent.keyboard("1/2/202");
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.keyboard("7");
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("2027-01-02");
    await expect.element(box).toHaveValue("1/2/2027");
    await userEvent.tab();
    await expect.element(box).toHaveValue("Jan 2, 2027");
  });

  it("follows the value it's given", async () => {
    const screen = await render(<DatePicker aria-label="Start" locale="en" value="2027-01-15" />);
    await expect.element(screen.getByRole("textbox")).toHaveValue("Jan 15, 2027");
    await screen.rerender(<DatePicker aria-label="Start" locale="en" value="2027-02-01" />);
    await expect.element(screen.getByRole("textbox")).toHaveValue("Feb 1, 2027");
  });

  it("works in a Form, with a clear message for every problem", async () => {
    const onFormSubmit = vi.fn();
    const validate = vi.fn(() => null);
    const screen = await render(
      <Form onFormSubmit={onFormSubmit}>
        <Field label="Start" name="start" validate={validate}>
          <DatePicker locale="en" required />
        </Field>
        <FormSubmit>Save</FormSubmit>
      </Form>,
    );
    const box = screen.getByRole("textbox", { name: "Start" });
    await box.fill("soon");
    await screen.getByRole("button", { name: "Save" }).click();
    await expect.element(screen.getByText(/^Enter a date, such as /)).toBeVisible();
    await expect.element(box).toHaveFocus();
    expect(onFormSubmit).not.toHaveBeenCalled();

    await box.fill("Feb 3 2027");
    await userEvent.keyboard("{Enter}");
    await vi.waitFor(() => expect(onFormSubmit).toHaveBeenCalledOnce());
    expect(onFormSubmit.mock.lastCall?.[0]).toEqual({ start: "2027-02-03" });
    expect(validate).toHaveBeenLastCalledWith("2027-02-03", { start: "2027-02-03" });
  });

  it("says that an empty date is required", async () => {
    const onFormSubmit = vi.fn();
    const screen = await render(
      <Form onFormSubmit={onFormSubmit}>
        <Field label="Start" name="start">
          <DatePicker required />
        </Field>
        <FormSubmit>Save</FormSubmit>
      </Form>,
    );
    await screen.getByRole("button", { name: "Save" }).click();
    await expect.element(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
    await expect.element(screen.getByRole("textbox")).toHaveFocus();
    expect(onFormSubmit).not.toHaveBeenCalled();
  });

  it("is submitted as a date computers can read", async () => {
    const screen = await render(
      <form data-testid="form">
        <DatePicker aria-label="Start" name="start" defaultValue="2027-01-15" />
      </form>,
    );
    const form = screen.getByTestId("form").element() as HTMLFormElement;
    expect([...new FormData(form)]).toEqual([["start", "2027-01-15"]]);
  });

  it("can be turned off by its Field", async () => {
    const screen = await render(
      <Field label="Start" disabled>
        <DatePicker />
      </Field>,
    );
    await expect.element(screen.getByRole("textbox")).toBeDisabled();
    await expect.element(screen.getByRole("button")).toBeDisabled();
  });

  it.each(looks)("has no accessibility problems open in $theme $palette $mode", async (look) => {
    applyLook(look);
    const screen = await render(
      <div className="bg-background text-foreground">
        <Field label="Start">
          <DatePicker defaultValue="2027-01-15" />
        </Field>
      </div>,
    );
    await expectAccessible(screen.container);
    await screen.getByRole("button", { name: "Pick a date" }).click();
    const dialog = screen.getByRole("dialog");
    await expect.element(dialog).toBeVisible();
    await expectAccessible(dialog.element());
  });
});
