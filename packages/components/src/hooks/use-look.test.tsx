import { beforeEach, expect, it } from "vitest";
import { render } from "vitest-browser-react";

import { restoreLook, setLook, useLook } from "./use-look";

beforeEach(() => localStorage.clear());

const { dataset } = document.documentElement;

function Current() {
  const { theme, palette, mode } = useLook();
  return (
    <p>
      {theme} {palette} {mode}
    </p>
  );
}

it("updates every component that shows the look", async () => {
  const screen = await render(
    <>
      <Current />
      <Current />
    </>,
  );
  await expect.element(screen.getByText("basic blue light").first()).toBeVisible();
  setLook({ theme: "retro" });
  await expect.poll(() => screen.getByText("retro console dark").elements()).toHaveLength(2);
  setLook({ theme: "retro", palette: "arcade" });
  await expect.poll(() => screen.getByText("retro arcade dark").elements()).toHaveLength(2);
  expect(dataset).toMatchObject({ theme: "retro", palette: "arcade" });
});

it("keeps each palette's own mode until someone chooses one", async () => {
  const screen = await render(<Current />);
  setLook({ theme: "retro", palette: "handheld" });
  await expect.element(screen.getByText("retro handheld light")).toBeVisible();
  expect(dataset.mode).toBeUndefined();

  setLook({ mode: "dark" });
  await expect.element(screen.getByText("retro handheld dark")).toBeVisible();
  setLook({ theme: "basic" });
  await expect.element(screen.getByText("basic blue dark")).toBeVisible();

  delete dataset.mode;
  restoreLook();
  expect(dataset).toMatchObject({ theme: "basic", palette: "blue", mode: "dark" });

  localStorage.clear();
  delete dataset.theme;
  restoreLook();
  expect(dataset.mode).toBeUndefined();
});

it("leaves the page's own look alone for a new visitor", () => {
  // Without data-palette, because the colours are the app's own.
  delete dataset.palette;
  Object.assign(dataset, { theme: "retro", mode: "light" });
  restoreLook();
  expect({ ...dataset }).toEqual({ theme: "retro", mode: "light" });
});

it("remembers the look, and uses the fallback only for a new visitor", () => {
  restoreLook({ theme: "terminal", palette: "green" });
  expect(dataset).toMatchObject({ theme: "terminal", palette: "green" });

  setLook({ theme: "retro", palette: "cga" });
  delete dataset.theme;
  delete dataset.palette;
  restoreLook({ theme: "terminal" });
  expect(dataset).toMatchObject({ theme: "retro", palette: "cga" });
});

it.each(["not json", "null", '{"theme":"gone","palette":"blue"}'])(
  "ignores a saved look it can't use: %s",
  (saved) => {
    localStorage.setItem("loadoutui-look", saved);
    restoreLook();
    expect(dataset).toMatchObject({ theme: "basic", palette: "blue" });
  },
);

it("follows a change made in another tab", async () => {
  const screen = await render(<Current />);
  localStorage.setItem("loadoutui-look", '{"theme":"terminal","palette":"dos","mode":"light"}');
  window.dispatchEvent(new StorageEvent("storage", { key: "loadoutui-look" }));
  await expect.element(screen.getByText("terminal dos light")).toBeVisible();
});
