import axe from "axe-core";
import { defaultLoadout, encodeLoadout } from "loadoutui/loadout";
import { themes } from "loadoutui/themes";
import { MemoryRouter, useLocation } from "react-router";
import { beforeEach, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { App } from "../app";
import "../styles.css";
import { collide, routeLeaders } from "./leader-lines";
import { cssOf } from "./take-home";

const root = document.documentElement;

beforeEach(async () => {
  localStorage.clear();
  root.lang = "en";
  document.body.className = "bg-background font-body text-foreground";
  await page.viewport(1440, 900);
});

function Address() {
  return <aside data-testid="address">{useLocation().search}</aside>;
}

async function open(search = "") {
  const screen = await render(
    <MemoryRouter initialEntries={[`/customizer${search}`]}>
      <App />
      <Address />
    </MemoryRouter>,
  );
  await expect.element(screen.getByRole("heading", { name: "Customizer" })).toBeVisible();
  const code = () => screen.getByTestId("address").element().textContent.slice(8, 18);
  return { ...screen, code };
}

const basic = defaultLoadout("basic");
const retro = defaultLoadout("retro");

it.each(
  themes.flatMap(({ id }) => (["light", "dark"] as const).map((mode) => [id, mode] as const)),
)("has no accessibility problems in %s %s", async (theme, mode) => {
  const custom = encodeLoadout({ ...defaultLoadout(theme), mode });
  for (const [view, width] of [
    ["loadout", 1440],
    ["field", 1440],
    ["loadout", 390],
  ] as const) {
    await page.viewport(width, 900);
    const screen = await open(`?custom=${custom}&view=${view}`);
    // While a colour fades to another, axe sees one in between.
    await vi.waitUntil(() => document.getAnimations().length === 0);
    const { violations } = await axe.run(document);
    expect(violations.flatMap(({ id, nodes }) => nodes.map(({ html }) => `${id} ${html}`))).toEqual(
      [],
    );
    expect(root.scrollWidth).toBe(width);
    await screen.unmount();
  }
});

it("tries an item on, equips it, and gives the same code for the same loadout", async () => {
  const screen = await open();
  await expect.poll(screen.code).toBe(encodeLoadout(basic));
  const title = screen.getByRole("heading", { name: "Website relaunch" });
  const fraunces = screen.getByRole("button", { name: "Fraunces" });

  await fraunces.hover();
  await expect.element(title).toHaveStyle({ fontFamily: "Fraunces, ui-serif, Georgia, serif" });
  await expect.element(screen.getByText(/KB more/)).toBeVisible();
  expect(screen.code()).toBe(encodeLoadout(basic));
  await title.hover();
  await expect.element(screen.getByText(/KB more/)).not.toBeInTheDocument();

  await fraunces.click();
  await expect.poll(screen.code).toBe(encodeLoadout({ ...basic, titleFont: "fraunces" }));
  await expect.element(screen.getByRole("button", { name: "Title font Fraunces" })).toBeVisible();
  await screen.getByRole("button", { name: /^Figtree/ }).click();
  await expect.poll(screen.code).toBe(encodeLoadout(basic));
});

it("drags an item onto its slot", async () => {
  const screen = await open();
  await userEvent.dragAndDrop(
    screen.getByRole("button", { name: "Inter" }),
    screen.getByRole("button", { name: "Title font Figtree" }),
  );
  await expect.poll(screen.code).toBe(encodeLoadout({ ...basic, titleFont: "inter" }));
});

it("makes a palette from one colour", async () => {
  const screen = await open();
  await screen.getByRole("button", { name: "Palette Blue" }).click();
  await screen.getByRole("button", { name: "Your own colour" }).click();
  const hex = screen.getByRole("textbox", { name: "Hex" });
  await hex.fill("#ffee0");
  await expect.element(hex).toBeInvalid();
  await hex.fill("ffee00");
  await expect.element(screen.getByText("Adjusted so text stays readable")).toBeVisible();
  const custom = { ...basic, palette: "custom", color: "#ffee00" } as const;
  await expect.poll(screen.code).toBe(encodeLoadout(custom));
  await screen.getByRole("radio", { name: "Terminal" }).click();
  await expect.poll(screen.code).toBe(
    encodeLoadout({
      ...defaultLoadout("terminal"),
      mode: "light",
      palette: "custom",
      color: "#ffee00",
    }),
  );
});

it("keeps three loadouts for the next visit", async () => {
  const screen = await open();
  await userEvent.keyboard("2");
  await expect.poll(screen.code).toBe(encodeLoadout(retro));
  await screen.getByRole("button", { name: "Rename Loadout 2" }).click();
  await userEvent.keyboard("Arcade 1{Enter}");
  await screen.getByRole("switch", { name: "Lamp" }).click();
  await screen.unmount();

  const again = await open();
  await expect
    .element(again.getByRole("button", { name: "Arcade 1", exact: true }))
    .toHaveAttribute("aria-pressed", "true");
  await expect.poll(again.code).toBe(encodeLoadout({ ...retro, mode: "light" }));
  await userEvent.keyboard("1");
  await expect.poll(again.code).toBe(encodeLoadout(basic));
});

it("opens a loadout from a link, and can bring back the one it replaced", async () => {
  const terminal = encodeLoadout(defaultLoadout("terminal"));
  const screen = await open(`?custom=${terminal}`);
  await expect.element(screen.getByRole("heading", { name: "deploy api" })).toBeVisible();
  await expect.element(screen.getByText(/is now in Loadout 1/)).toBeVisible();
  await screen.getByRole("button", { name: "Undo" }).first().click();
  await expect.poll(screen.code).toBe(encodeLoadout(basic));
  await screen.unmount();

  const invalid = await open("?custom=1234567890");
  await expect.element(invalid.getByText(/This link has no valid loadout/)).toBeVisible();
  await expect.poll(invalid.code).toBe(encodeLoadout(basic));
});

it("undoes random gear and a reset", async () => {
  const screen = await open();
  await screen.getByRole("button", { name: "Random gear" }).click();
  await expect.poll(screen.code).not.toBe(encodeLoadout(basic));
  const random = screen.code();
  await screen.getByRole("button", { name: "Reset" }).click();
  await expect.poll(screen.code).toBe(encodeLoadout(basic));
  await screen.getByRole("button", { name: "Undo" }).click();
  await expect.poll(screen.code).toBe(random);
  await screen.getByRole("button", { name: "Undo" }).click();
  await screen.getByRole("button", { name: "Redo" }).click();
  await expect.poll(screen.code).toBe(random);
});

it("shows popups from the example blocks in the chosen text size", async () => {
  const large = encodeLoadout({ ...retro, textSize: 125 });
  const screen = await open(`?custom=${large}&view=field`);
  await screen.getByRole("button", { name: "Red potion, 3" }).click();
  const item = screen.getByRole("menuitem", { name: "Use" });
  await expect.element(item).toBeVisible();
  const size = Number.parseFloat(getComputedStyle(item.element()).getPropertyValue("--spacing"));
  expect(size).toBeCloseTo(0.3125);
  await item.click();
  await expect.element(screen.getByText("104 / 120")).toBeVisible();
});

it("copies the CSS and takes the loadout to the documentation", async () => {
  const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
  const screen = await open(`?custom=${encodeLoadout(retro)}`);
  await expect.poll(() => root.dataset.theme).toBe("retro");
  await screen.getByRole("button", { name: "Get the code" }).click();
  await expect
    .element(screen.getByRole("region", { name: "npm command" }))
    .toHaveTextContent(`npx loadoutui@latest apply ${encodeLoadout(retro)}`);
  await expect
    .element(screen.getByRole("region", { name: "npm starter command" }))
    .toHaveTextContent(`npm create loadoutui@latest my-app -- --loadout ${encodeLoadout(retro)}`);
  await screen.getByText("Set it up by hand").click();
  await screen.getByRole("button", { name: "Copy the CSS" }).click();
  await expect.element(screen.getByText("CSS copied")).toBeVisible();
  expect(writeText).toHaveBeenCalledExactlyOnceWith(cssOf(retro, encodeLoadout(retro)));
  writeText.mockRestore();

  await screen.getByRole("button", { name: "Close" }).click();
  await screen.getByRole("link", { name: "Docs", exact: true }).first().click();
  await expect
    .element(screen.getByRole("heading", { level: 1, name: "Getting started" }))
    .toBeVisible();
  expect(root.dataset.theme).toBe("retro");
  expect(root.style.getPropertyValue("font-size")).toBe(`${retro.textSize}%`);
});

it("writes a style sheet for a loadout", () => {
  const css = cssOf({ ...basic, palette: "custom", color: "#7c3aed", textSize: 112.5 }, "code");
  expect(css).toContain('@import "loadoutui/themes/basic.css";');
  expect(css).toContain('@import "@fontsource/figtree/600.css";');
  expect(css).toContain("font-size: 112.5%;");
  expect(css).toContain("--ui-primary: #7c3aed;");
});

it("routes the lines without crossing them", () => {
  const leaders = [
    { id: "a", from: { x: 0, y: 50 }, to: { x: 300, y: 100 } },
    { id: "b", from: { x: 0, y: 200 }, to: { x: 300, y: 140 } },
    { id: "c", from: { x: 0, y: 350 }, to: { x: 300, y: 180 } },
  ];
  const [a, b, c] = routeLeaders(leaders, 0, 300).map(({ points }) => points);
  if (!a || !b || !c) throw new Error("A line is missing");
  expect([collide(a, b), collide(b, c), collide(a, c)]).toEqual([false, false, false]);
});
