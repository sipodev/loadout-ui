import { describe, expect, it, vi } from "vitest";
import { type Locator, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";
import { Button, ButtonLink, IconButton } from "./button";

/** Puts focus just before the button, so one Tab reaches it whatever earlier tests clicked. */
async function tabFrom(before: Locator) {
  await before.click();
  await userEvent.tab();
}

const before = <input aria-label="Before" />;

describe("Button", () => {
  it("runs onClick for mouse, Enter and Space", async () => {
    const onClick = vi.fn();
    const screen = await render(<Button onClick={onClick}>Save</Button>);
    const button = screen.getByRole("button", { name: "Save" });

    await button.click();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");

    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it("does not submit a form unless asked to", async () => {
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    const screen = await render(
      <form onSubmit={onSubmit}>
        <Button>Cancel</Button>
        <Button type="submit">Send</Button>
      </form>,
    );

    await screen.getByRole("button", { name: "Cancel" }).click();
    expect(onSubmit).not.toHaveBeenCalled();
    await screen.getByRole("button", { name: "Send" }).click();
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it("can't be clicked or focused when disabled", async () => {
    const onClick = vi.fn();
    const screen = await render(
      <>
        {before}
        <Button disabled onClick={onClick}>
          Save
        </Button>
      </>,
    );
    const button = screen.getByRole("button", { name: "Save" });

    await expect.element(button).toBeDisabled();
    await button.click({ force: true });
    await tabFrom(screen.getByLabelText("Before"));
    expect(onClick).not.toHaveBeenCalled();
    await expect.element(button).not.toHaveFocus();
  });

  it("blocks clicks but keeps focus while loading", async () => {
    const onClick = vi.fn();
    const screen = await render(
      <>
        {before}
        <Button onClick={onClick}>Save</Button>
      </>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    await tabFrom(screen.getByLabelText("Before"));
    await expect.element(button).toHaveFocus();

    await screen.rerender(
      <>
        {before}
        <Button loading onClick={onClick}>
          Save
        </Button>
      </>,
    );
    await userEvent.keyboard("{Enter}");
    await button.click({ force: true });

    expect(onClick).not.toHaveBeenCalled();
    await expect.element(button).toHaveFocus();
    await expect.element(button).toHaveAttribute("aria-busy", "true");
    await expect.element(button).toHaveAttribute("aria-disabled", "true");
  });

  it("passes on className and ref", async () => {
    const ref = { current: null as HTMLElement | null };
    const screen = await render(
      <Button ref={ref} className="rounded-full">
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" }).element();
    expect(ref.current).toBe(button);
    expect(button.className).not.toContain("rounded-theme");
  });

  it.each(looks)("has no accessibility problems in $theme $palette $mode", async (look) => {
    applyLook(look);
    const screen = await render(
      <main className="bg-background p-4 text-foreground">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
      </main>,
    );
    await expectAccessible(screen.container);
  });

  it("shows a focus ring for keyboard users", async () => {
    const screen = await render(
      <>
        {before}
        <Button>Save</Button>
      </>,
    );
    await tabFrom(screen.getByLabelText("Before"));
    const { outlineStyle, outlineWidth } = getComputedStyle(
      screen.getByRole("button", { name: "Save" }).element(),
    );
    expect({ outlineStyle, outlineWidth }).toEqual({ outlineStyle: "solid", outlineWidth: "2px" });
  });
});

/** Stands in for a router's link, which takes `to` instead of `href`. */
function RouterLink({ to, children, ...props }: { to: string } & React.ComponentProps<"a">) {
  return (
    <a {...props} href={`#${to}`}>
      {children}
    </a>
  );
}

describe("ButtonLink", () => {
  it("is a real link", async () => {
    const screen = await render(<ButtonLink href="#docs">Docs</ButtonLink>);
    const link = screen.getByRole("link", { name: "Docs" });
    await expect.element(link).toHaveAttribute("href", "#docs");
    expect(link.element().tagName).toBe("A");
  });

  it("can wrap a router's link", async () => {
    const screen = await render(
      <ButtonLink variant="secondary" render={<RouterLink to="settings" />}>
        Settings
      </ButtonLink>,
    );
    const link = screen.getByRole("link", { name: "Settings" });
    await expect.element(link).toHaveAttribute("href", "#settings");
    await expect.element(link).toHaveClass("bg-secondary");
  });
});

describe("IconButton", () => {
  it("is square, and shows a spinner in place of its icon", async () => {
    const icon = <svg viewBox="0 0 16 16" aria-hidden="true" />;
    const screen = await render(<IconButton aria-label="Add">{icon}</IconButton>);
    const button = screen.getByRole("button", { name: "Add" });
    const { width, height } = button.element().getBoundingClientRect();
    expect([width, height]).toEqual([40, 40]);
    expect(button.element().querySelector("svg")?.getBoundingClientRect().width).toBe(16);

    await screen.rerender(
      <IconButton aria-label="Add" loading>
        {icon}
      </IconButton>,
    );
    expect(button.element().querySelector("svg")).toBeNull();
    expect(button.element().querySelector("[data-slot=spinner]")).not.toBeNull();
  });
});
