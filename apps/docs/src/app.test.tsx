import axe from "axe-core";
import { beforeEach, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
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

it.each([...pages.map((page) => page.path), "/nowhere"])(
  "%s has no accessibility problems",
  async (path) => {
    const screen = await open(path);
    await expect.element(screen.getByRole("heading", { level: 1 })).toBeVisible();
    const { violations } = await axe.run(document);
    expect(violations).toEqual([]);
  },
);

it("changes and remembers the theme, palette and mode", async () => {
  const screen = await open("/");
  await screen.getByRole("combobox", { name: "Theme" }).click();
  await screen.getByRole("option", { name: "Retro game" }).click();
  const darkMode = screen.getByRole("switch", { name: "Dark mode" });
  await expect.element(darkMode).toBeChecked();
  expect(document.documentElement.dataset).toMatchObject({ theme: "retro", palette: "console" });

  await screen.getByRole("combobox", { name: "Palette" }).click();
  await screen.getByRole("option", { name: "Handheld" }).click();
  await expect
    .element(screen.getByRole("combobox", { name: "Palette" }))
    .toHaveTextContent("Handheld");
  expect(document.documentElement.dataset.palette).toBe("handheld");
  await expect.element(darkMode).not.toBeChecked();
  await darkMode.click();
  expect(getComputedStyle(document.documentElement).colorScheme).toBe("dark");
  expect(JSON.parse(localStorage.getItem("loadoutui-look") ?? "")).toEqual({
    theme: "retro",
    palette: "handheld",
    mode: "dark",
  });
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
  expect(headings.filter((title) => title !== "Props" && title !== "Basic")).toEqual(page.headings);
});

it("finds a page with the keyboard", async () => {
  const screen = await open("/");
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
