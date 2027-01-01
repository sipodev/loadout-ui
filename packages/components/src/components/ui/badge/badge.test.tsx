import { expect, it } from "vitest";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";
import { Badge } from "./badge";

it("is small text that takes your own classes", async () => {
  const screen = await render(<Badge className="uppercase">Beta</Badge>);
  const badge = screen.getByText("Beta");
  await expect.element(badge).toHaveClass("uppercase");
  expect(getComputedStyle(badge.element()).fontSize).toBe("12px");
});

it.each(looks)("is accessible in $theme $palette $mode", async (look) => {
  applyLook(look);
  const screen = await render(
    <main className="bg-background p-4 text-foreground">
      <Badge>On track</Badge>
      <Badge variant="primary">Done</Badge>
      <Badge variant="outline">Draft</Badge>
      <Badge variant="destructive">At risk</Badge>
    </main>,
  );
  await expectAccessible(screen.container);
});
