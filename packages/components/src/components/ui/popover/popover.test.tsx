import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";

import { Button } from "../button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./popover";

const share = (
  <Popover>
    <PopoverTrigger render={<Button />}>Share</PopoverTrigger>
    <PopoverContent>
      <PopoverTitle>Share this project</PopoverTitle>
      <PopoverDescription>Anyone with the link can see it.</PopoverDescription>
      <PopoverClose render={<Button size="sm" />}>Done</PopoverClose>
    </PopoverContent>
  </Popover>
);

describe("Popover", () => {
  it("opens with its title as the name, and gives focus back when it closes", async () => {
    const screen = await render(share);
    const trigger = screen.getByRole("button", { name: "Share" });
    await trigger.click();
    const popover = screen.getByRole("dialog", { name: "Share this project" });
    await expect.element(popover).toHaveAccessibleDescription("Anyone with the link can see it.");
    await popover.getByRole("button", { name: "Done" }).click();
    await expect.element(popover).not.toBeInTheDocument();
    await expect.element(trigger).toHaveFocus();
  });

  it("closes with Escape", async () => {
    const onOpenChange = vi.fn();
    const screen = await render(
      <Popover onOpenChange={onOpenChange}>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent aria-label="More">Text</PopoverContent>
      </Popover>,
    );
    await screen.getByRole("button").click();
    await expect.element(screen.getByRole("dialog", { name: "More" })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect.element(screen.getByRole("dialog")).not.toBeInTheDocument();
    expect(onOpenChange).toHaveBeenCalledTimes(2);
  });

  it.each(looks)("has no accessibility problems in $theme $palette $mode", async (look) => {
    applyLook(look);
    const screen = await render(share);
    await screen.getByRole("button", { name: "Share" }).click();
    const popover = screen.getByRole("dialog");
    await expect.element(popover).toBeVisible();
    await expectAccessible(popover.element());
  });
});
