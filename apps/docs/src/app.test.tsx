import axe from "axe-core";
import { beforeEach, expect, it, vi } from "vitest";
import { page as browser, userEvent } from "vitest/browser";
import { MemoryRouter } from "react-router";
import { render } from "vitest-browser-react";

import { App } from "./app";
import { pages } from "./navigation";
import "./styles.css";

beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
  delete document.documentElement.dataset.palette;
  delete document.documentElement.dataset.mode;
  document.documentElement.lang = "en";
  document.body.className = "bg-background font-body text-foreground";
});

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

it.each(["/", ...pages.map((page) => page.path), "/nowhere"])(
  "%s has no accessibility problems",
  async (path) => {
    const screen = await open(path);
    await expect.element(screen.getByRole("heading", { level: 1 })).toBeVisible();
    const { violations } = await axe.run(document);
    expect(violations).toEqual([]);
  },
);

it("wears the active loadout on every page, and remembers it", async () => {
  await browser.viewport(1280, 800);
  const root = document.documentElement;
  const screen = await open("/");
  const saved = screen.getByRole("group", { name: "Saved loadouts" });
  await saved.getByRole("button", { name: "Loadout 2" }).click();
  expect(root.dataset).toMatchObject({ theme: "retro", palette: "console" });

  const lamp = screen.getByRole("switch", { name: "Lamp" });
  await expect.element(lamp).not.toBeChecked();
  await lamp.click();
  expect(getComputedStyle(root).colorScheme).toBe("light");
  expect(JSON.parse(localStorage.getItem("loadoutui-look") ?? "")).toEqual({
    theme: "retro",
    palette: "console",
    mode: "light",
  });

  await screen.getByRole("link", { name: "Components" }).click();
  await expect.element(screen.getByRole("heading", { level: 1, name: "Accordion" })).toBeVisible();
  expect(root.dataset).toMatchObject({ theme: "retro", mode: "light" });

  await screen.unmount();
  const again = await open("/docs");
  await expect.element(again.getByRole("switch", { name: "Lamp" })).toBeChecked();
  expect(root.dataset.theme).toBe("retro");
  await browser.viewport(414, 896);
});

it("tries on a theme from the home page, and can undo it", async () => {
  const screen = await open("/");
  await screen.getByRole("button", { name: /^Terminal/ }).click();
  await expect.poll(() => document.documentElement.dataset.theme).toBe("terminal");
  await screen.getByRole("button", { name: "Undo" }).click();
  await expect.poll(() => document.documentElement.dataset.theme).toBe("basic");
});

it("has short names for the form pages in the menu", async () => {
  await browser.viewport(1280, 800);
  const screen = await open("/components/form");
  const menu = screen.getByRole("navigation", { name: "Pages", exact: true });
  await menu.getByRole("link", { name: "Validation", exact: true }).click();
  await expect
    .element(screen.getByRole("heading", { level: 1, name: "Form validation" }))
    .toBeVisible();
  await menu.getByRole("link", { name: "Basic", exact: true }).click();
  await expect.element(screen.getByRole("heading", { level: 1, name: "Form" })).toBeVisible();
  await browser.viewport(414, 896);
});

it("keeps everything from the header in the menu on a phone", async () => {
  const screen = await open("/docs");
  await expect.element(screen.getByRole("switch", { name: "Lamp" })).not.toBeInTheDocument();
  await screen.getByRole("button", { name: "Menu" }).click();
  const menu = screen.getByRole("dialog", { name: "Menu" });
  await expect.element(menu.getByRole("link", { name: "Customizer" })).toBeVisible();
  await menu.getByRole("button", { name: "Loadout 2" }).click();
  await expect.poll(() => document.documentElement.dataset.theme).toBe("retro");
  await expect.element(menu.getByRole("switch", { name: "Lamp" })).toBeVisible();
});

it("closes the menu on a phone after picking a page", async () => {
  const screen = await open("/");
  await screen.getByRole("button", { name: "Menu" }).click();
  const menu = screen.getByRole("dialog");
  await menu.getByRole("link", { name: "Theming" }).click();
  await expect.element(screen.getByRole("heading", { level: 1, name: "Theming" })).toBeVisible();
  await expect.element(menu).not.toBeInTheDocument();
});

it.each([
  ["/theming", "Theming"],
  ["/icons", "Icons"],
  ["/components", "Accordion"],
])("sends the old address %s to %s", async (path, name) => {
  const screen = await open(path);
  await expect.element(screen.getByRole("heading", { level: 1, name })).toBeVisible();
});

it("shows and hides a password", async () => {
  const screen = await open("/components/input");
  const password = screen.getByRole("textbox", { name: "Password" });
  await expect.element(password).toHaveAttribute("type", "password");
  await screen.getByRole("button", { name: "Show password" }).click();
  await expect.element(password).toHaveAttribute("type", "text");
  await screen.getByRole("button", { name: "Hide password" }).click();
  await expect.element(password).toHaveAttribute("type", "password");
});

it("walks through the form with several steps", async () => {
  const screen = await open("/components/form-validation");
  const person = screen.getByRole("form", { name: "Your details" });
  await person.getByRole("button", { name: "Next" }).click();
  const name = person.getByRole("textbox", { name: "Name" });
  await expect.element(name).toHaveAccessibleDescription("Enter your name.");

  await name.fill("Ada");
  await person.getByRole("textbox", { name: "Email" }).fill("ada@example.com");
  await person.getByRole("button", { name: "Next" }).click();

  const ticket = screen.getByRole("form", { name: "Your ticket" });
  await ticket.getByRole("textbox").fill("Vegetarian");
  await ticket.getByRole("button", { name: "Back" }).click();
  await expect.element(name).toHaveValue("Ada");
  await person.getByRole("button", { name: "Next" }).click();
  await expect.element(ticket.getByRole("textbox")).toHaveValue("Vegetarian");

  await ticket.getByRole("combobox", { name: "Ticket" }).click();
  await screen.getByRole("option", { name: "One day" }).click();
  await ticket.getByRole("button", { name: "Book ticket" }).click();
  await expect.element(screen.getByText(/Ada is booked/)).toBeVisible();
});

it("copies an example's code", async () => {
  const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
  const screen = await open("/components/switch");
  await screen.getByRole("button", { name: "Copy Basic code" }).click();
  await expect.element(screen.getByText("Copied")).toBeInTheDocument();
  const code = screen.getByRole("region", { name: "Basic code" }).element().textContent;
  expect(writeText).toHaveBeenCalledExactlyOnceWith(code);

  writeText.mockRejectedValue(new Error("Blocked"));
  await screen.getByRole("button", { name: "Copy Basic code" }).click();
  await expect
    .element(screen.getByRole("alert").getByText("The code wasn't copied"))
    .toBeInTheDocument();
  writeText.mockRestore();
});

it.each(pages)("the search knows what is on $title", async (page) => {
  const screen = await open(page.path);
  await expect
    .element(screen.getByRole("heading", { level: 1, name: page.title, exact: true }))
    .toBeVisible();
  const main = screen.getByRole("main").element();
  expect(main.querySelector("h1 + p")?.textContent).toBe(page.description);
  const headings = [...main.querySelectorAll("section[id] > h2")].map((h2) => h2.textContent);
  const shared = ["Props", "Basic", "Equip it"];
  expect(headings.filter((title) => !shared.includes(title))).toEqual(page.headings);
});

it("finds a page with the keyboard", async () => {
  const screen = await open("/docs");
  await userEvent.keyboard("{Control>}k{/Control}");
  const input = screen.getByRole("combobox", { name: "Search the documentation" });
  await expect.element(input).toHaveFocus();
  await expect.element(screen.getByText("Recommended")).toBeVisible();
  await expect.element(screen.getByText("Recently viewed")).not.toBeInTheDocument();
  // While the dialog fades in, its text is too pale for axe.
  await vi.waitUntil(
    () => !document.querySelector("[data-starting-style]") && document.getAnimations().length === 0,
  );
  const { violations } = await axe.run(document);
  expect(violations).toEqual([]);

  await userEvent.keyboard("modal{Enter}");
  await expect.element(screen.getByRole("heading", { level: 1, name: "Dialog" })).toBeVisible();
  await expect.element(screen.getByRole("dialog")).not.toBeInTheDocument();
  await expect.element(screen.getByRole("heading", { level: 1 })).toHaveFocus();

  await userEvent.keyboard("/");
  const recent = screen.getByRole("group", { name: "Recently viewed" });
  await expect.element(recent.getByRole("option", { name: /^Getting started/ })).toBeVisible();
  await expect.element(input).toHaveValue("");
  await userEvent.keyboard("{Escape}");
  await expect.element(screen.getByRole("heading", { level: 1 })).toHaveFocus();
});

it("opens a heading, and helps when nothing matches", async () => {
  const screen = await open("/");
  await screen.getByRole("button", { name: "Search", exact: true }).click();
  await userEvent.keyboard("zzz");
  await expect.element(screen.getByText(/Nothing found for “zzz”/)).toBeVisible();
  await expect.element(screen.getByRole("group", { name: "Recommended" })).toBeVisible();

  await screen.getByRole("combobox", { name: "Search the documentation" }).fill("button loading");
  await screen.getByRole("option", { name: /^Loading/ }).click();
  await expect.element(screen.getByRole("heading", { name: "Loading" })).toBeInViewport();
  await expect.element(screen.getByRole("heading", { name: "Loading" })).toHaveFocus();
  expect(window.scrollY).toBeGreaterThan(0);
});

it("keeps the result under the pointer picked after the pointer leaves the search", async () => {
  const screen = await open("/");
  await screen.getByRole("button", { name: "Search", exact: true }).click();
  const button = screen.getByRole("option", { name: /^Button/ });
  await button.hover();
  await expect.element(button).toHaveAttribute("data-highlighted");

  // The top left corner of the page, outside the dialog.
  await userEvent.hover(document.documentElement, { position: { x: 1, y: 1 }, force: true });
  await new Promise((resolve) => setTimeout(resolve, 100));
  await expect.element(button).toHaveAttribute("data-highlighted");
});

it("gives the command and the source of a component, for the package manager someone uses", async () => {
  const screen = await open("/components/date-picker");
  await expect
    .element(screen.getByRole("region", { name: "npm equip command" }))
    .toHaveTextContent("npx loadoutui@latest add date-picker");
  await screen.getByRole("tab", { name: "pnpm" }).click();
  await screen.getByText("Show its source code").click();
  const source = screen.getByRole("region", {
    name: "src/components/ui/date-picker/date-picker.tsx",
  });
  await expect.element(source).toBeVisible();
  expect(source.element().textContent).toContain("export function DatePicker");

  // The other pages know it too.
  await screen.unmount();
  const docs = await open("/docs");
  await expect
    .element(docs.getByRole("region", { name: "pnpm starter command" }))
    .toHaveTextContent("pnpm create loadoutui my-app");
  await docs.getByRole("tab", { name: "npm", exact: true }).first().click();
});
