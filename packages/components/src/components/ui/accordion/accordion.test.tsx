import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";

import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "./accordion";

const questions = (
  <>
    <AccordionItem value="refund">
      <AccordionTrigger>Can I get a refund?</AccordionTrigger>
      <AccordionPanel>Yes, within 30 days.</AccordionPanel>
    </AccordionItem>
    <AccordionItem value="team">
      <AccordionTrigger>Can I add my team?</AccordionTrigger>
      <AccordionPanel>Yes, on the team plan.</AccordionPanel>
    </AccordionItem>
    <AccordionItem value="old" disabled>
      <AccordionTrigger>Old question</AccordionTrigger>
      <AccordionPanel>Old answer</AccordionPanel>
    </AccordionItem>
  </>
);

describe("Accordion", () => {
  it("opens one item at a time, with the keyboard too", async () => {
    const onValueChange = vi.fn();
    const screen = await render(<Accordion onValueChange={onValueChange}>{questions}</Accordion>);
    const refund = screen.getByRole("button", { name: "Can I get a refund?" });
    await refund.click();
    await expect.element(refund).toHaveAttribute("aria-expanded", "true");
    await expect.element(screen.getByText("Yes, within 30 days.")).toBeVisible();

    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await expect.element(screen.getByText("Yes, on the team plan.")).toBeVisible();
    await expect.element(refund).toHaveAttribute("aria-expanded", "false");
    expect(onValueChange.mock.lastCall?.[0]).toEqual(["team"]);
  });

  it("can keep several open, and turn one off", async () => {
    const screen = await render(
      <Accordion multiple defaultValue={["refund", "team"]}>
        {questions}
      </Accordion>,
    );
    await expect.element(screen.getByText("Yes, within 30 days.")).toBeVisible();
    await expect.element(screen.getByText("Yes, on the team plan.")).toBeVisible();
    const old = screen.getByRole("button", { name: "Old question" });
    await old.click({ force: true });
    await expect.element(old).toHaveAttribute("aria-expanded", "false");
  });

  it("puts the titles at the given heading level", async () => {
    const screen = await render(<Accordion level={2}>{questions}</Accordion>);
    await expect
      .element(screen.getByRole("heading", { level: 2, name: "Can I get a refund?" }))
      .toBeVisible();
  });

  it.each(looks)("has no accessibility problems in $theme $palette $mode", async (look) => {
    applyLook(look);
    const screen = await render(
      <div className="bg-background text-foreground">
        <Accordion level={2} defaultValue={["refund"]}>
          {questions}
        </Accordion>
      </div>,
    );
    await expectAccessible(screen.container);
  });
});
