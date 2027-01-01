import { expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";
import { Button } from "../button";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLinkItem,
  type MenuProps,
  MenuSeparator,
  MenuTrigger,
} from "./menu";

const onRename = vi.fn();

function ProjectMenu(props: MenuProps) {
  return (
    <Menu {...props}>
      <MenuTrigger render={<Button />}>Project</MenuTrigger>
      <MenuContent>
        <MenuItem onClick={onRename}>Rename</MenuItem>
        <MenuItem disabled>Move</MenuItem>
        <MenuLinkItem href="#settings">Settings</MenuLinkItem>
        <MenuSeparator />
        <MenuGroup label="Show">
          <MenuCheckboxItem defaultChecked>Dates</MenuCheckboxItem>
          <MenuCheckboxItem>Owners</MenuCheckboxItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem destructive>Delete</MenuItem>
      </MenuContent>
    </Menu>
  );
}

it("runs an action, closes and gives focus back", async () => {
  onRename.mockClear();
  const screen = await render(<ProjectMenu />);
  const trigger = screen.getByRole("button", { name: "Project" });
  await trigger.click();
  await screen.getByRole("menuitem", { name: "Rename" }).click();

  expect(onRename).toHaveBeenCalledOnce();
  await expect.element(screen.getByRole("menu")).not.toBeInTheDocument();
  await expect.element(trigger).toHaveFocus();
});

it("works with the arrow keys, by typing and with Escape", async () => {
  const screen = await render(<ProjectMenu />);
  const trigger = screen.getByRole("button", { name: "Project" });
  (trigger.element() as HTMLElement).focus();
  await userEvent.keyboard("{Enter}");
  await expect.element(screen.getByRole("menuitem", { name: "Rename" })).toHaveFocus();
  await userEvent.keyboard("del");
  await expect.element(screen.getByRole("menuitem", { name: "Delete" })).toHaveFocus();
  await userEvent.keyboard("{ArrowUp}");
  await expect.element(screen.getByRole("menuitemcheckbox", { name: "Owners" })).toHaveFocus();

  await userEvent.keyboard("{Escape}");
  await expect.element(screen.getByRole("menu")).not.toBeInTheDocument();
  await expect.element(trigger).toHaveFocus();
});

it("keeps the menu open while options are ticked", async () => {
  const screen = await render(<ProjectMenu defaultOpen />);
  const owners = screen.getByRole("menuitemcheckbox", { name: "Owners" });
  await owners.click();
  await expect.element(owners).toBeChecked();
  await expect.element(screen.getByRole("menuitemcheckbox", { name: "Dates" })).toBeChecked();
  await expect.element(screen.getByRole("group", { name: "Show" })).toBeVisible();
});

it("has real links", async () => {
  const screen = await render(<ProjectMenu defaultOpen />);
  await expect
    .element(screen.getByRole("menuitem", { name: "Settings" }))
    .toHaveAttribute("href", "#settings");
});

it.each(looks)("has no accessibility problems in $theme $palette $mode", async (look) => {
  applyLook(look);
  const screen = await render(<ProjectMenu />);
  await screen.getByRole("button", { name: "Project" }).click();
  const menu = screen.getByRole("menu");
  await expect.element(menu).toBeVisible();
  await expectAccessible(menu.element());

  await screen.getByRole("menuitem", { name: "Delete" }).hover();
  await expect
    .element(screen.getByRole("menuitem", { name: "Delete" }))
    .toHaveAttribute("data-highlighted");
  await expectAccessible(menu.element());
});
