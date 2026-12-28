import axe from "axe-core";
import { beforeEach, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router";
import { render } from "vitest-browser-react";

import { App, pages } from "./app";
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
