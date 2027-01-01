import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";
import { Tab, Tabs, TabsList, TabsPanel } from "./tabs";

const example = (
  <Tabs defaultValue="overview">
    <TabsList aria-label="Project">
      <Tab value="overview">Overview</Tab>
      <Tab value="billing" disabled>
        Billing
      </Tab>
      <Tab value="members">Members</Tab>
    </TabsList>
    <TabsPanel value="overview">12 open tasks</TabsPanel>
    <TabsPanel value="billing">Paid monthly</TabsPanel>
    <TabsPanel value="members">3 people</TabsPanel>
  </Tabs>
);

describe("Tabs", () => {
  it("shows the panel of the picked tab, named after that tab", async () => {
    const screen = await render(example);
    await expect
      .element(screen.getByRole("tabpanel", { name: "Overview" }))
      .toHaveTextContent("12 open tasks");

    await screen.getByRole("tab", { name: "Members" }).click();
    await expect
      .element(screen.getByRole("tabpanel", { name: "Members" }))
      .toHaveTextContent("3 people");
    await expect.element(screen.getByText("12 open tasks")).not.toBeInTheDocument();
  });

  it("moves with the arrow keys and picks with Enter", async () => {
    const screen = await render(example);
    const members = screen.getByRole("tab", { name: "Members" });
    await screen.getByRole("tab", { name: "Overview" }).click();

    await userEvent.keyboard("{End}");
    await expect.element(members).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect.element(members).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowRight}");
    await expect.element(screen.getByRole("tab", { name: "Overview" })).toHaveFocus();
  });

  it("puts the indicator under the picked tab", async () => {
    const screen = await render(example);
    const tab = screen.getByRole("tab", { name: "Members" });
    await tab.click();
    const indicator = screen.getByRole("tablist").element().lastElementChild;
    await expect
      .poll(() => indicator?.getBoundingClientRect().left)
      .toBeCloseTo(tab.element().getBoundingClientRect().left, 0);
    expect(indicator?.getBoundingClientRect().height).toBeGreaterThanOrEqual(2);
  });

  it.each(looks)("has no accessibility problems in $theme $palette $mode", async (look) => {
    applyLook(look);
    const screen = await render(
      <main className="bg-background p-4 text-foreground">{example}</main>,
    );
    await expectAccessible(screen.container);
  });
});
