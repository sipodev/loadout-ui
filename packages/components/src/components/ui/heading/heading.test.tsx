import { expect, it } from "vitest";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";
import { Heading } from "./heading";

it("sets the level, and a size that can differ from it", async () => {
  const screen = await render(
    <>
      <Heading level={1}>Page</Heading>
      <Heading level={2}>Section</Heading>
      <Heading level={2} size="xl">
        Large section
      </Heading>
    </>,
  );
  const sizeOf = (name: string) =>
    getComputedStyle(screen.getByRole("heading", { name, exact: true }).element()).fontSize;

  await expect.element(screen.getByRole("heading", { level: 1, name: "Page" })).toBeVisible();
  await expect
    .element(screen.getByRole("heading", { level: 2, name: "Large section" }))
    .toBeVisible();
  expect(sizeOf("Large section")).toBe(sizeOf("Page"));
  const { lineHeight } = getComputedStyle(screen.getByText("Page").element());
  expect(parseFloat(lineHeight) / parseFloat(sizeOf("Page"))).toBeCloseTo(1.25);
  expect(sizeOf("Section")).not.toBe(sizeOf("Page"));
});

it.each(looks)("follows the theme in $theme $palette $mode", async (look) => {
  applyLook(look);
  const screen = await render(
    <main className="bg-background p-4 text-foreground">
      <Heading level={1}>Page</Heading>
    </main>,
  );
  const expected = { basic: "Figtree", retro: "Pixelify Sans", terminal: "IBM Plex Mono" };
  const { fontFamily } = getComputedStyle(screen.getByRole("heading").element());
  expect(fontFamily).toContain(expected[look.theme]);
  await expectAccessible(screen.container);
});
