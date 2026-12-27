import { beforeEach, expect, it } from "vitest";
import { render } from "vitest-browser-react";

import { restoreLook, setLook, useLook } from "./look";

beforeEach(() => localStorage.clear());

const { dataset } = document.documentElement;

function Current() {
  const { theme, palette } = useLook();
  return (
    <p>
      {theme} {palette}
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
  await expect.element(screen.getByText("basic blue").first()).toBeVisible();
  setLook({ theme: "retro" });
  await expect.poll(() => screen.getByText("retro console").elements()).toHaveLength(2);
  setLook({ theme: "retro", palette: "arcade" });
  await expect.poll(() => screen.getByText("retro arcade").elements()).toHaveLength(2);
  expect(dataset).toMatchObject({ theme: "retro", palette: "arcade" });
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
  localStorage.setItem("loadoutui-look", '{"theme":"terminal","palette":"dos"}');
  window.dispatchEvent(new StorageEvent("storage", { key: "loadoutui-look" }));
  await expect.element(screen.getByText("terminal dos")).toBeVisible();
});
