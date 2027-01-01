import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";

import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { ScrollArea } from "./scroll-area";

const lines = Array.from({ length: 40 }, (_, index) => <p key={index}>Line {index + 1}</p>);

describe("ScrollArea", () => {
  it("scrolls with the keyboard, and has a name", async () => {
    const screen = await render(
      <ScrollArea aria-label="Log" className="h-40 w-60">
        {lines}
      </ScrollArea>,
    );
    const viewport = screen.getByRole("region", { name: "Log" });
    await userEvent.tab();
    await expect.element(viewport).toHaveFocus();
    await userEvent.keyboard("{End}");
    await expect.poll(() => viewport.element().scrollTop).toBeGreaterThan(100);
  });

  it("lets text wrap when it only scrolls down", async () => {
    const screen = await render(
      <ScrollArea aria-label="Log" className="h-40 w-60">
        <p>{"Many words that have to wrap. ".repeat(40)}</p>
      </ScrollArea>,
    );
    const viewport = screen.getByRole("region").element();
    expect(viewport.scrollWidth).toBe(viewport.clientWidth);
    expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight);
  });

  it("isn't a stop for the keyboard when everything fits", async () => {
    const screen = await render(
      <ScrollArea aria-label="Log" className="h-40">
        <p>Short</p>
      </ScrollArea>,
    );
    await userEvent.tab();
    await expect.element(screen.getByRole("region")).not.toHaveFocus();
  });

  it.each(looks)("has no accessibility problems in $theme $palette $mode", async (look) => {
    applyLook(look);
    const screen = await render(
      <ScrollArea
        aria-label="Log"
        orientation="both"
        className="h-40 w-40 bg-background text-foreground"
      >
        <div className="w-96">{lines}</div>
      </ScrollArea>,
    );
    await expectAccessible(screen.container);
  });
});
