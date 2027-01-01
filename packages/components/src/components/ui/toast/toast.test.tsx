import { afterEach, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";
import { Dialog, DialogContent, DialogTitle } from "../dialog";
import { closeToast, showToast, Toaster } from "./toast";

afterEach(() => closeToast());

it("shows a message, reads it out politely, and closes it", async () => {
  const screen = await render(<Toaster />);
  showToast({ title: "Project saved", description: "Everyone can see it now." });

  const region = screen.getByRole("region", { name: "Notifications" });
  await expect.element(region).toHaveAttribute("aria-live", "polite");
  const toast = region.getByRole("dialog", { name: "Project saved" });
  await expect.element(toast).toHaveAccessibleDescription("Everyone can see it now.");
  // The buttons are only exposed to screen readers while the messages are in use.
  await toast.hover();
  await toast.getByRole("button", { name: "Close" }).click();
  await expect.element(toast).not.toBeInTheDocument();
});

it("closes by itself, and errors stay", async () => {
  const screen = await render(
    <>
      <p>Page</p>
      <Toaster />
    </>,
  );
  // A pointer over the messages keeps them open.
  await screen.getByText("Page").hover();
  showToast({ title: "Link copied", timeout: 50 });
  showToast({ title: "Couldn't save", type: "error" });
  await expect.element(screen.getByRole("alert")).toHaveTextContent("Couldn't save");
  await expect.element(screen.getByText("Link copied")).not.toBeInTheDocument();
  await expect.element(screen.getByRole("alert")).toBeInTheDocument();
});

it("runs an action once and closes", async () => {
  const onClick = vi.fn();
  const screen = await render(<Toaster />);
  showToast({ title: "Task deleted", action: { label: "Undo", onClick } });
  await screen.getByRole("button", { name: "Undo" }).click();
  expect(onClick).toHaveBeenCalledOnce();
  await expect.element(screen.getByText("Task deleted")).not.toBeInTheDocument();
});

it("replaces a message with the same id completely", async () => {
  const screen = await render(<Toaster />);
  showToast({ id: "save", title: "Saving", description: "One moment.", timeout: 0 });
  await expect.element(screen.getByText("One moment.")).toBeVisible();
  showToast({ id: "save", title: "Saved", type: "success" });
  await expect.element(screen.getByRole("dialog", { name: "Saved" })).toBeVisible();
  expect(screen.getByText("Saving").query()).toBeNull();
  expect(screen.getByText("One moment.").query()).toBeNull();
});

it("shows only the newest messages up to the limit", async () => {
  const screen = await render(<Toaster limit={2} />);
  for (const title of ["One", "Two", "Three"]) showToast({ title });
  await expect.element(screen.getByText("Three")).toBeVisible();
  await expect.element(screen.getByText("One")).not.toBeVisible();
  const newest = screen.getByRole("dialog", { name: "Three" });
  await newest.hover();
  await newest.getByRole("button", { name: "Close" }).click();
  await expect.element(screen.getByText("One")).toBeVisible();
});

it("can be reached with F6 and closed with Escape", async () => {
  const screen = await render(
    <>
      <input aria-label="Name" />
      <Toaster />
    </>,
  );
  await screen.getByLabelText("Name").click();
  showToast({ title: "Project saved" });
  await expect.element(screen.getByText("Project saved")).toBeVisible();
  await userEvent.keyboard("{F6}");
  await userEvent.tab();
  await expect.element(screen.getByRole("dialog", { name: "Project saved" })).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await expect.element(screen.getByText("Project saved")).not.toBeInTheDocument();
  await expect.element(screen.getByLabelText("Name")).toHaveFocus();
});

it("can be used over an open dialog without closing it", async () => {
  const screen = await render(
    <>
      <Toaster />
      <Dialog defaultOpen>
        <DialogContent>
          <DialogTitle>Edit</DialogTitle>
        </DialogContent>
      </Dialog>
    </>,
  );
  showToast({ title: "Draft saved" });
  const text = screen.getByText("Draft saved");
  await expect.element(text).toBeVisible();
  const toast = text.element().closest("[role=dialog]")!;
  const { x, y } = toast.querySelector("button[aria-label=Close]")!.getBoundingClientRect();
  expect(toast.contains(document.elementFromPoint(x + 5, y + 5))).toBe(true);
  await userEvent.click(toast.querySelector("button[aria-label=Close]")!);
  await expect.element(text).not.toBeInTheDocument();
  await expect.element(screen.getByText("Edit")).toBeVisible();
});

it.each(looks)("has no accessibility problems in $theme $palette $mode", async (look) => {
  applyLook(look);
  const screen = await render(<Toaster />);
  showToast({
    title: "Project saved",
    description: "Everyone can see it.",
    type: "success",
    action: { label: "Undo", onClick: () => {} },
  });
  showToast({ title: "Couldn't save", description: "Try again.", type: "error" });
  await expect.element(screen.getByText("Project saved")).toBeVisible();
  await expectAccessible();
});
