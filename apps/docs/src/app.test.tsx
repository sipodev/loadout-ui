import axe from "axe-core";
import { beforeEach, expect, it } from "vitest";
import { MemoryRouter } from "react-router";
import { render } from "vitest-browser-react";

import { App } from "./app";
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

it.each(["/", "/theming", "/components/button", "/nowhere"])(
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

  await screen.getByRole("radio", { name: "Handheld" }).click();
  expect(document.documentElement.dataset.palette).toBe("handheld");
  expect(JSON.parse(localStorage.getItem("look") ?? "")).toEqual({
    theme: "retro",
    palette: "handheld",
  });
});
