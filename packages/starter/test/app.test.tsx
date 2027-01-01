import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";

import { App } from "@/app";
import { expectAccessible } from "../../components/test/accessibility";
import { applyLook, looks } from "../../ui/test/themes";
import "./styles.css";

beforeEach(async () => {
  localStorage.clear();
  applyLook({ theme: "basic", palette: "blue", mode: "light" });
  await page.viewport(1100, 800);
});

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

describe("the starter project", () => {
  // The first palette of each theme. The tests of the components cover the others.
  const firstLooks = looks.filter(({ palette }) => ["blue", "console"].includes(palette));
  const terminal = looks.filter(({ theme }) => theme === "terminal").slice(0, 2);

  it.each([...firstLooks, ...terminal])("is accessible in $theme $mode", async (look) => {
    applyLook(look);
    const screen = await open("/inventory");
    await expectAccessible();
    await screen.getByRole("link", { name: "My app" }).click();
    await expect
      .element(screen.getByRole("heading", { level: 1 }))
      .toHaveTextContent("Your app is ready");
    await expectAccessible();
  });

  it("adds, sorts and drops gear", async () => {
    const screen = await open("/inventory");
    await screen.getByRole("button", { name: "Add gear" }).click();
    await screen.getByRole("textbox", { name: "Name" }).fill("Anvil");
    await screen.getByRole("spinbutton", { name: "Weight in kg" }).fill("40");
    await screen.getByRole("button", { name: "Add", exact: true }).click();
    await expect.element(screen.getByRole("dialog")).not.toBeInTheDocument();
    await expect
      .element(screen.getByRole("row", { name: /Anvil/ }))
      .toHaveTextContent("AnvilWeapon40.0");

    await screen.getByRole("button", { name: /Weight/ }).click();
    await expect.element(screen.getByRole("row").nth(1)).toHaveTextContent("LanternTool0.9");

    await screen.getByRole("checkbox", { name: "Select Anvil" }).click();
    await screen.getByRole("button", { name: "Drop selected" }).click();
    await expect.element(screen.getByRole("row", { name: /Anvil/ })).not.toBeInTheDocument();
  });

  it("keeps the dialog open when a field is empty", async () => {
    const screen = await open("/inventory");
    await screen.getByRole("button", { name: "Add gear" }).click();
    await screen.getByRole("button", { name: "Add", exact: true }).click();
    await expect.element(screen.getByRole("textbox", { name: "Name" })).toHaveFocus();
  });

  it("changes the theme and remembers it", async () => {
    const screen = await open("/");
    await screen.getByRole("button", { name: "Theme" }).click();
    await screen.getByRole("menuitemcheckbox", { name: "Terminal" }).click();
    expect(document.documentElement.dataset.theme).toBe("terminal");
    expect(localStorage.getItem("loadoutui-look")).toContain("terminal");
  });

  it("fits a phone, with the pages in a menu", async () => {
    await page.viewport(375, 700);
    const screen = await open("/");
    await screen.getByRole("button", { name: "Pages" }).click();
    await screen.getByRole("menuitem", { name: "Inventory" }).click();
    await expect.element(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Inventory");
    expect(document.documentElement.scrollWidth).toBe(375);
  });

  it("says when a page doesn't exist", async () => {
    const screen = await open("/nothing");
    await expect.element(screen.getByText("This page doesn't exist")).toBeVisible();
  });
});
