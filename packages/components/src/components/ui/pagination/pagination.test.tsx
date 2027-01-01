import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";

import { pageList } from "./page-list";
import { Pagination } from "./pagination";

describe("pageList", () => {
  it("shows every page when there are few", () => {
    expect(pageList(2, 7, 1)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(pageList(1, 1, 1)).toEqual([1]);
    expect(pageList(1, 0, 1)).toEqual([]);
  });

  it("leaves out pages on one side or both", () => {
    expect(pageList(4, 20, 1)).toEqual([1, 2, 3, 4, 5, "end-gap", 20]);
    expect(pageList(5, 20, 1)).toEqual([1, "start-gap", 4, 5, 6, "end-gap", 20]);
    expect(pageList(17, 20, 1)).toEqual([1, "start-gap", 16, 17, 18, 19, 20]);
  });

  it("always has equally many entries, with the current page and no doubles", () => {
    for (const siblings of [0, 1, 2])
      for (let page = 1; page <= 30; page += 1) {
        const entries = pageList(page, 30, siblings);
        expect(entries).toHaveLength(siblings * 2 + 5);
        expect(new Set(entries).size).toBe(entries.length);
        expect(entries).toContain(page);
      }
  });
});

describe("Pagination", () => {
  it("marks the current page and calls back with another one", async () => {
    const onPageChange = vi.fn();
    const screen = await render(<Pagination page={2} pageCount={9} onPageChange={onPageChange} />);
    await expect
      .element(screen.getByRole("button", { name: "Page 2", exact: true }))
      .toHaveAttribute("aria-current", "page");
    await screen.getByRole("button", { name: "Page 3" }).click();
    await screen.getByRole("button", { name: "Next page" }).click();
    await screen.getByRole("button", { name: "Previous page" }).click();
    await screen.getByRole("button", { name: "Page 2", exact: true }).click();
    expect(onPageChange.mock.calls).toEqual([[3], [3], [1]]);
  });

  it("keeps keyboard focus on the first page's Previous", async () => {
    const onPageChange = vi.fn();
    const screen = await render(<Pagination page={1} pageCount={9} onPageChange={onPageChange} />);
    const previous = screen.getByRole("button", { name: "Previous page" });
    await expect.element(previous).toHaveAttribute("aria-disabled", "true");
    previous.element().focus();
    await expect.element(previous).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(onPageChange).not.toHaveBeenCalled();
  });

  it("can be links", async () => {
    const screen = await render(
      <Pagination page={1} pageCount={3} href={(page) => `?page=${page}`} />,
    );
    await expect
      .element(screen.getByRole("link", { name: "Next page" }))
      .toHaveAttribute("href", "?page=2");
    await expect.element(screen.getByRole("button", { name: "Previous page" })).toBeVisible();
  });

  it.each(looks)("has no accessibility problems in $theme $palette $mode", async (look) => {
    applyLook(look);
    const screen = await render(
      <div className="bg-background text-foreground">
        <Pagination page={5} pageCount={20} />
      </div>,
    );
    await expectAccessible(screen.container);
  });
});
