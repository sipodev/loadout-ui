import axe from "axe-core";
import { beforeEach, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { themes } from "loadoutui/themes";

import { App } from "./app";
import { closeToast } from "./components/ui/toast";
import { restoreLook } from "./hooks/use-look";
import "./styles.css";

beforeEach(() => {
  closeToast();
  localStorage.clear();
  Object.assign(document.documentElement, { lang: "en" });
  Object.assign(document.documentElement.dataset, { theme: "retro", palette: "console" });
  delete document.documentElement.dataset.mode;
  document.body.className = "bg-background font-body text-foreground";
});

it("adds a game with the keyboard and remembers it", async () => {
  const screen = await render(<App />);
  const add = screen.getByRole("button", { name: "Add game" });
  (add.element() as HTMLElement).focus();
  await userEvent.keyboard("{Enter}");
  await expect.element(screen.getByRole("textbox", { name: "Title" })).toHaveFocus();

  await userEvent.keyboard("Copper Skies{Enter}");
  const platform = screen.getByRole("combobox", { name: "Platform" });
  await expect.element(platform).toHaveFocus();
  await expect.element(platform).toHaveAccessibleDescription("Pick a platform.");
  await userEvent.keyboard("{Enter}");
  await expect.element(screen.getByRole("option", { name: "PC" })).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect.element(platform).toHaveFocus();
  await screen.getByRole("textbox", { name: "Title" }).click();
  await userEvent.keyboard("{Enter}");

  await expect.element(screen.getByRole("dialog", { name: "Add a game" })).not.toBeInTheDocument();
  await expect.element(screen.getByRole("heading", { name: "Copper Skies" })).toBeVisible();
  await expect.element(add).toHaveFocus();
  await screen.unmount();
  const again = await render(<App />);
  await again.getByRole("tab", { name: "Up next (2)" }).click();
  await expect.element(again.getByRole("heading", { name: "Copper Skies" })).toBeVisible();
});

it("doesn't accept the same game twice", async () => {
  const screen = await render(<App />);
  await screen.getByRole("button", { name: "Options for Tiny Orbit" }).click();
  await screen.getByRole("menuitem", { name: "Edit" }).click();
  const title = screen.getByRole("textbox", { name: "Title" });
  await expect.element(title).toHaveValue("Tiny Orbit");
  await title.fill("lantern keep");
  await screen.getByRole("button", { name: "Save changes" }).click();
  await expect.element(title).toHaveAccessibleDescription("This game is already on your list.");
  await expect.element(title).toHaveFocus();
});

it("moves and removes games without losing focus, and can undo both", async () => {
  const screen = await render(<App />);
  const panel = screen.getByRole("tabpanel");
  await screen.getByRole("button", { name: "Mark finished" }).first().click();
  await expect.element(screen.getByText("Lantern Keep moved to Finished")).toBeVisible();
  await expect.element(panel).toHaveFocus();
  await screen.getByRole("button", { name: "Undo" }).click();
  await expect.element(screen.getByRole("heading", { name: "Lantern Keep" })).toBeVisible();

  await screen.getByRole("button", { name: "Options for Lantern Keep" }).click();
  await screen.getByRole("menuitem", { name: "Remove" }).click();
  await expect.element(screen.getByRole("menu")).not.toBeInTheDocument();
  await expect.element(panel).toHaveFocus();
  await expect.element(screen.getByRole("tab", { name: "Playing (1)" })).toBeVisible();

  await screen.getByRole("button", { name: "Undo" }).click();
  await expect.element(panel.getByRole("heading").first()).toHaveTextContent("Lantern Keep");
});

it("gives focus back to the options button after editing", async () => {
  const screen = await render(<App />);
  const options = screen.getByRole("button", { name: "Options for Tiny Orbit" });
  await options.click();
  await screen.getByRole("menuitem", { name: "Edit" }).click();
  await expect.element(screen.getByRole("textbox", { name: "Title" })).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await expect.element(screen.getByRole("dialog", { name: "Edit game" })).not.toBeInTheDocument();
  await expect.element(options).toHaveFocus();
});

const looks = themes.flatMap(({ id }) => [
  { theme: id, mode: "light" },
  { theme: id, mode: "dark" },
]);

it.each(looks)("has no accessibility problems in $theme $mode", async (look) => {
  Object.assign(document.documentElement.dataset, look);
  delete document.documentElement.dataset.palette;
  const screen = await render(<App />);
  await expect.element(screen.getByRole("heading", { level: 1 })).toBeVisible();
  expect((await axe.run(document)).violations).toEqual([]);
});

it("changes and remembers the look", async () => {
  const screen = await render(<App />);
  await screen.getByRole("combobox", { name: "Theme" }).click();
  await screen.getByRole("option", { name: "Terminal" }).click();
  await screen.getByRole("combobox", { name: "Palette" }).click();
  await screen.getByRole("option", { name: "Plasma" }).click();
  await expect
    .element(screen.getByRole("combobox", { name: "Palette" }))
    .toHaveTextContent("Plasma");
  await screen.getByRole("switch", { name: "Dark mode" }).click();

  Object.assign(document.documentElement.dataset, {
    theme: "basic",
    palette: "blue",
    mode: "dark",
  });
  restoreLook({ theme: "retro" });
  expect(document.documentElement.dataset).toMatchObject({
    theme: "terminal",
    palette: "plasma",
    mode: "light",
  });
});

it("shows the colours of the theme on the page", () => {
  const { dataset } = document.documentElement;
  const colours = themes.map(({ id, palettes }) => {
    Object.assign(dataset, { theme: id, palette: palettes[0]?.id });
    return getComputedStyle(document.documentElement).getPropertyValue("--ui-primary");
  });
  expect(new Set(colours).size).toBe(themes.length);
});
