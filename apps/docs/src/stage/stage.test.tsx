import axe from "axe-core";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { MemoryRouter } from "react-router";
import { render } from "vitest-browser-react";

import { App } from "../app";
import { componentPages } from "../navigation";
import { slugOf } from "../site/previews";
import "../styles.css";
import sizes from "./sizes.json";
import { stages } from "./stages";

beforeEach(async () => {
  await page.viewport(1280, 900);
  localStorage.clear();
  document.documentElement.lang = "en";
  document.body.className = "bg-background font-body text-foreground";
});

const open = async (path: string) => {
  const screen = await render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
  const stage = screen.getByRole("region", { name: /^Try / });
  return {
    screen,
    stage,
    code: () => stage.getByRole("region", { name: / on the stage$/ }).element().textContent,
    choices: stage.getByRole("region", { name: "Choices" }),
  };
};

it("has a stage and a measured size for every component", () => {
  // Form and Form validation are about whole forms, so there is nothing to put on a stage.
  const slugs = componentPages
    .map(({ path }) => slugOf(path))
    .filter((slug) => !slug.startsWith("form"));
  expect(Object.keys(stages).toSorted()).toEqual(slugs.toSorted());
  expect(Object.keys(sizes).toSorted()).toEqual(slugs.toSorted());
});

describe.each(Object.entries(stages))("%s", (name, stage) => {
  if (!stage) return;

  it("changes its code with every choice, and has no accessibility problems", async () => {
    const errors = vi.spyOn(console, "error");
    const initial = Object.fromEntries(
      stage.options.map(({ id, choices, initial: first = choices[0] ?? "" }) => [id, first]),
    );
    const codes = stage.options.flatMap(({ id, choices }) =>
      choices.map((choice) => stage.code({ ...initial, [id]: choice }, "lucide")),
    );
    // The first code comes back once for every option.
    expect(new Set(codes).size).toBe(codes.length - stage.options.length + 1);

    const { screen, choices, stage: region } = await open(`/components/${name}`);
    for (const { id, label, choices: all } of stage.options) {
      await region.getByRole("button", { name: `${label} ${initial[id]}`, exact: true }).click();
      const last = all.at(-1) ?? "";
      const button = choices.getByRole("button", { name: last, exact: true });
      if (button.element().ariaDisabled === "true") continue;
      await button.click();
      await expect.element(button).toHaveAttribute("aria-pressed", "true");
    }
    const { violations } = await axe.run(region.element());
    expect(violations).toEqual([]);
    expect(errors).not.toHaveBeenCalled();
    errors.mockRestore();
    await screen.unmount();
  });
});

it("tries a choice under the pointer or with the keyboard, and equips it with a click", async () => {
  const { screen, stage, code, choices } = await open("/components/button");
  const ghost = choices.getByRole("button", { name: "ghost" });
  await ghost.hover();
  expect(code()).toContain('variant="ghost"');
  await stage.getByRole("heading", { name: "Stats" }).hover();
  expect(code()).not.toContain("variant");

  choices.getByRole("button", { name: "secondary" }).element().focus();
  await expect.poll(code).toContain('variant="secondary"');
  await userEvent.keyboard("{Enter}");
  await expect
    .element(stage.getByRole("button", { name: "Variant secondary" }))
    .toBeInTheDocument();

  await stage.getByRole("button", { name: "Reset" }).click();
  await expect.element(stage.getByRole("button", { name: "Variant primary" })).toBeInTheDocument();
  await screen.unmount();
});

it("says why two choices don't go together", async () => {
  const { stage, code, choices } = await open("/components/button");
  await stage.getByRole("button", { name: "Loading Off" }).click();
  await choices.getByRole("button", { name: "On" }).click();
  await stage.getByRole("button", { name: "Disabled Off" }).click();
  const on = choices.getByRole("button", { name: "On" });
  await expect.element(on).toHaveAttribute("aria-disabled", "true");
  on.element().focus();
  await expect.element(choices.getByText(/already blocks clicks/)).toBeVisible();
  await userEvent.keyboard("{Enter}");
  expect(code()).not.toContain("disabled");
});
