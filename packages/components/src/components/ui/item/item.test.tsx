import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";

import { Button } from "../button";
import { Item, ItemList } from "./item";

const team = (
  <ItemList aria-label="Team" divided>
    <Item
      media={<svg viewBox="0 0 16 16" />}
      title="Ada"
      description="Owner"
      action={<Button size="sm">Edit</Button>}
    />
    <Item variant="outline" title="Grace" href="#grace" description="Editor" />
  </ItemList>
);

describe("Item", () => {
  it("is a list item in a list, and nothing special outside one", async () => {
    const screen = await render(
      <>
        {team}
        <Item title="Alone" />
      </>,
    );
    expect(screen.getByRole("list", { name: "Team" }).getByRole("listitem").all()).toHaveLength(2);
    expect(screen.getByText("Alone").element().closest("li")).toBeNull();
  });

  it("is a link all over, except on its action", async () => {
    const onEdit = vi.fn();
    const screen = await render(
      <Item
        data-testid="item"
        title="Ada"
        description="Owner"
        href="#ada"
        action={<Button onClick={onEdit}>Edit</Button>}
      />,
    );
    await screen.getByRole("button", { name: "Edit" }).click();
    expect(onEdit).toHaveBeenCalledOnce();
    expect(location.hash).toBe("");

    await screen.getByTestId("item").click({ position: { x: 4, y: 4 } });
    await expect.poll(() => location.hash).toBe("#ada");
    history.replaceState(null, "", location.pathname + location.search);

    await userEvent.tab({ shift: true });
    await expect.element(screen.getByRole("link", { name: "Ada" })).toBeVisible();
  });

  it.each(looks)("has no accessibility problems in $theme $palette $mode", async (look) => {
    applyLook(look);
    const screen = await render(<div className="bg-background text-foreground">{team}</div>);
    await expectAccessible(screen.container);
  });
});
