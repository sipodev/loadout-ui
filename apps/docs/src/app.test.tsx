import axe from "axe-core";
import { beforeEach, expect, it } from "vitest";
import { MemoryRouter } from "react-router";
import { render } from "vitest-browser-react";

import { App, pages } from "./app";
import "./styles.css";

beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
  delete document.documentElement.dataset.palette;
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

it("changes and remembers the theme and palette", async () => {
  const screen = await open("/");
  await screen.getByRole("radio", { name: "Retro game" }).click();
  expect(document.documentElement.dataset).toMatchObject({ theme: "retro", palette: "console" });

  await screen.getByRole("combobox", { name: "Palette" }).click();
  await screen.getByRole("option", { name: "Handheld" }).click();
  await expect
    .element(screen.getByRole("combobox", { name: "Palette" }))
    .toHaveTextContent("Handheld");
  expect(document.documentElement.dataset.palette).toBe("handheld");
  expect(JSON.parse(localStorage.getItem("look") ?? "")).toEqual({
    theme: "retro",
    palette: "handheld",
  });
});
