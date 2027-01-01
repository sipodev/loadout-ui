import axe from "axe-core";
import { expect, vi } from "vitest";

/** Runs axe, and fails if it couldn't check colour contrast, which every theme relies on. */
export async function expectAccessible(element: Element = document.body) {
  // Popups are invisible for a frame while they open, and axe skips what it can't see.
  await vi.waitUntil(() => !document.querySelector("[data-starting-style]"));
  const { violations, passes } = await axe.run(element, {
    // A test renders a piece of a page, so page-level landmarks don't apply.
    rules: { region: { enabled: false } },
  });
  expect(violations).toEqual([]);
  expect(passes.map((rule) => rule.id)).toContain("color-contrast");
}
