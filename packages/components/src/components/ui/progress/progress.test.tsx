import { expect, it } from "vitest";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";
import { Progress } from "./progress";

it("tells screen readers how far along it is", async () => {
  const screen = await render(<Progress aria-label="Upload" value={30} max={120} />);
  const bar = screen.getByRole("progressbar", { name: "Upload" });
  await expect.element(bar).toHaveAttribute("aria-valuenow", "30");
  await expect.element(bar).toHaveAttribute("aria-valuemax", "120");
});

it("fills the same share of the bar", async () => {
  const screen = await render(<Progress aria-label="Upload" value={30} max={120} />);
  const track = screen.getByRole("progressbar").element().firstElementChild;
  const fill = track?.firstElementChild;
  expect((fill?.clientWidth ?? 0) / (track?.clientWidth ?? 1)).toBeCloseTo(0.25, 1);
});

it("fills whole segments", async () => {
  const screen = await render(<Progress aria-label="Health" value={74} max={120} segments={12} />);
  const track = screen.getByRole("progressbar").element().firstElementChild;
  expect(track?.children).toHaveLength(12);
  expect(track?.querySelectorAll(".bg-primary")).toHaveLength(7);
});

it("has no value while it isn't known", async () => {
  const screen = await render(<Progress aria-label="Upload" value={null} segments={12} />);
  await expect.element(screen.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow");
});

it.each(looks)("is accessible in $theme $palette $mode", async (look) => {
  applyLook(look);
  const screen = await render(
    <main className="bg-background p-4 text-foreground">
      <p id="upload">Uploading</p>
      <Progress aria-labelledby="upload" value={40} />
      <Progress aria-label="Health" value={40} segments={10} />
      <Progress aria-label="Search" value={null} />
    </main>,
  );
  await expectAccessible(screen.container);
});
