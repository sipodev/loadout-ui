import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";
import { Button } from "../button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  type DialogProps,
  DialogTitle,
  DialogTrigger,
} from "./dialog";

function DeleteDialog(props: DialogProps) {
  return (
    <Dialog {...props}>
      <DialogTrigger render={<Button />}>Open</DialogTrigger>
      <DialogContent>
        <DialogTitle>Delete this project?</DialogTitle>
        <DialogDescription>This can't be undone.</DialogDescription>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
          <Button variant="destructive">Delete project</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

describe("Dialog", () => {
  it("opens with a name, a description and focus inside", async () => {
    const screen = await render(<DeleteDialog />);
    await screen.getByRole("button", { name: "Open" }).click();

    const dialog = screen.getByRole("dialog", { name: "Delete this project?" });
    await expect.element(dialog).toHaveAccessibleDescription("This can't be undone.");
    await expect.element(screen.getByRole("button", { name: "Cancel" })).toHaveFocus();
  });

  it("keeps Tab inside and gives focus back when Escape closes it", async () => {
    const screen = await render(<DeleteDialog />);
    const trigger = screen.getByRole("button", { name: "Open" });
    await trigger.click();
    const cancel = screen.getByRole("button", { name: "Cancel" });
    await expect.element(cancel).toHaveFocus();

    await userEvent.tab();
    await userEvent.tab();
    await expect.element(screen.getByRole("button", { name: "Close" })).toHaveFocus();
    await userEvent.tab();
    await expect.element(cancel).toHaveFocus();

    await userEvent.keyboard("{Escape}");
    await expect.element(screen.getByRole("dialog")).not.toBeInTheDocument();
    await expect.element(trigger).toHaveFocus();
  });

  it.each(["Cancel", "Close"])("closes with the %s button", async (name) => {
    const onOpenChange = vi.fn();
    const screen = await render(<DeleteDialog defaultOpen onOpenChange={onOpenChange} />);
    await screen.getByRole("button", { name }).click();

    await expect.element(screen.getByRole("dialog")).not.toBeInTheDocument();
    expect(onOpenChange).toHaveBeenCalledOnce();
  });

  it("stays on screen when its content is taller than the window", async () => {
    const screen = await render(
      <Dialog defaultOpen>
        <DialogContent>
          <DialogTitle>Terms</DialogTitle>
          <div className="h-[200vh]" />
        </DialogContent>
      </Dialog>,
    );
    const { top, bottom } = screen.getByRole("dialog").element().getBoundingClientRect();
    expect(top).toBeGreaterThanOrEqual(0);
    expect(bottom).toBeLessThanOrEqual(window.innerHeight);
  });

  it.each(looks)("has no accessibility problems in $theme $palette $mode", async (look) => {
    applyLook(look);
    const screen = await render(<DeleteDialog defaultOpen />);
    const dialog = screen.getByRole("dialog");
    await expect.element(dialog).toBeVisible();
    await expectAccessible(dialog.element());
  });
});
