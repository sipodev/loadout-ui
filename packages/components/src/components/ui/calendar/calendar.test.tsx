import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";

import { Calendar } from "./calendar";

describe("Calendar", () => {
  it("picks a date as text", async () => {
    const onValueChange = vi.fn();
    const screen = await render(
      <Calendar defaultValue="2027-01-15" onValueChange={onValueChange} />,
    );
    await expect.element(screen.getByRole("grid", { name: "January 2027" })).toBeVisible();
    await expect.element(screen.getByRole("gridcell", { selected: true })).toHaveTextContent("15");
    await screen.getByRole("button", { name: "Wednesday, January 20, 2027" }).click();
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("2027-01-20");
  });

  it("moves through days and months with the keyboard", async () => {
    const onValueChange = vi.fn();
    const screen = await render(
      <Calendar {...{ autoFocus: true }} value="2027-01-31" onValueChange={onValueChange} />,
    );
    await expect
      .element(screen.getByRole("button", { name: "Sunday, January 31, 2027" }))
      .toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect
      .element(screen.getByRole("button", { name: "Monday, February 1, 2027" }))
      .toHaveFocus();
    await userEvent.keyboard("{PageDown}{Enter}");
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("2027-03-01");
  });

  it("keeps to its limits", async () => {
    const screen = await render(
      <Calendar
        defaultMonth="2027-01-01"
        min="2027-01-10"
        max="2027-01-20"
        isDateDisabled={(date) => date === "2027-01-15"}
      />,
    );
    for (const day of ["Saturday, January 9", "Friday, January 15", "Thursday, January 21"])
      await expect.element(screen.getByRole("button", { name: `${day}, 2027` })).toBeDisabled();
    await expect
      .element(screen.getByRole("button", { name: "Sunday, January 10, 2027" }))
      .toBeEnabled();
    await expect
      .element(screen.getByRole("button", { name: "Next month" }))
      .toHaveAttribute("aria-disabled", "true");
  });

  it("jumps to a month and a year", async () => {
    const screen = await render(<Calendar monthSelect defaultMonth="2027-01-01" />);
    await screen.getByRole("combobox", { name: "Year" }).selectOptions("1990");
    await screen.getByRole("combobox", { name: "Month" }).selectOptions("May");
    await expect.element(screen.getByRole("grid", { name: "May 1990" })).toBeVisible();
  });

  it("speaks the given language, and starts the week on the given day", async () => {
    const screen = await render(
      <Calendar locale="de" weekStartsOn={0} defaultMonth="2027-01-01" />,
    );
    await expect.element(screen.getByRole("grid", { name: "Januar 2027" })).toBeVisible();
    const days = screen.container.querySelectorAll("th");
    expect([...days].map((day) => day.textContent)).toEqual([
      "So",
      "Mo",
      "Di",
      "Mi",
      "Do",
      "Fr",
      "Sa",
    ]);
  });

  it.each(looks)("has no accessibility problems in $theme $palette $mode", async (look) => {
    applyLook(look);
    const screen = await render(
      <div className="bg-surface text-surface-foreground">
        <Calendar monthSelect defaultValue="2027-01-15" max="2027-01-25" />
      </div>,
    );
    await expectAccessible(screen.container);
  });
});
