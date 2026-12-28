import { expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../test/accessibility";
import { applyLook, looks } from "../../../test/themes";
import { Button } from "../button/button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "../menu/menu";
import { Tooltip } from "./tooltip";

const before = <input aria-label="Before" />;

it("opens on keyboard focus, describes the button, and closes on Escape", async () => {
  const screen = await render(
    <>
      {before}
      <Tooltip content="Saves a copy too">
        <Button>Save</Button>
      </Tooltip>
    </>,
  );
  const button = screen.getByRole("button", { name: "Save" });
  await expect.element(button).not.toHaveAttribute("aria-describedby");
  await screen.getByLabelText("Before").click();
  await userEvent.tab();
  await expect.element(screen.getByRole("tooltip")).toBeVisible();
  await expect.element(button).toHaveAccessibleDescription("Saves a copy too");

  await userEvent.keyboard("{Escape}");
  await expect.element(screen.getByRole("tooltip")).not.toBeInTheDocument();
  await expect.element(button).toHaveFocus();
});

it("opens on hover, and isn't read twice when it repeats the button's name", async () => {
  const screen = await render(
    <Tooltip content="Copy link" delay={0}>
      <Button aria-label="Copy link">⧉</Button>
    </Tooltip>,
  );
  const button = screen.getByRole("button", { name: "Copy link" });
  await button.hover();
  await expect.element(screen.getByRole("tooltip")).toHaveTextContent("Copy link");
  await expect.element(button).not.toHaveAttribute("aria-describedby");
});

it("works around the trigger of a menu", async () => {
  const screen = await render(
    <Menu>
      <Tooltip content="More actions" delay={0}>
        <MenuTrigger render={<Button aria-label="More" />}>…</MenuTrigger>
      </Tooltip>
      <MenuContent>
        <MenuItem>Rename</MenuItem>
      </MenuContent>
    </Menu>,
  );
  const button = screen.getByRole("button", { name: "More" });
  await button.hover();
  await expect.element(screen.getByRole("tooltip")).toBeVisible();
  await button.click();
  await expect.element(screen.getByRole("menuitem", { name: "Rename" })).toBeVisible();
  await expect.element(screen.getByRole("tooltip")).not.toBeInTheDocument();
});

it.each(looks)("has no accessibility problems in $theme $palette $mode", async (look) => {
  applyLook(look);
  const screen = await render(
    <main className="bg-background p-16 text-foreground">
      <Tooltip content="Saves a copy too" delay={0}>
        <Button>Save</Button>
      </Tooltip>
    </main>,
  );
  await screen.getByRole("button").hover();
  const tooltip = screen.getByRole("tooltip");
  await expect.element(tooltip).toBeVisible();
  await expectAccessible(tooltip.element());
});
