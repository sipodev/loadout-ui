import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";

const invoices = ({ onSort = () => {}, striped = false }) => (
  <Table striped={striped}>
    <TableCaption>Invoices from this year</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead>Customer</TableHead>
        <TableHead numeric sort="descending" onSort={onSort}>
          Amount
        </TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableHead scope="row">Ada</TableHead>
        <TableCell numeric>120</TableCell>
      </TableRow>
      <TableRow selected>
        <TableHead scope="row">Grace</TableHead>
        <TableCell numeric>80</TableCell>
      </TableRow>
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableHead scope="row">Total</TableHead>
        <TableCell numeric>200</TableCell>
      </TableRow>
    </TableFooter>
  </Table>
);

describe("Table", () => {
  it("is named by its caption, and its rows by their first cell", async () => {
    const screen = await render(invoices({}));
    const table = screen.getByRole("table", { name: "Invoices from this year" });
    await expect.element(table.getByRole("rowheader", { name: "Ada" })).toBeVisible();
  });

  it("sorts from the title of a column", async () => {
    const onSort = vi.fn();
    const screen = await render(invoices({ onSort }));
    await expect
      .element(screen.getByRole("columnheader", { name: "Amount" }))
      .toHaveAttribute("aria-sort", "descending");
    screen.getByRole("button", { name: "Amount" }).element().focus();
    await userEvent.keyboard("{Enter}");
    expect(onSort).toHaveBeenCalledOnce();
  });

  it("scrolls sideways when it's too wide, without moving the page", async () => {
    const screen = await render(
      <div style={{ width: 200 }}>
        <Table aria-label="Wide" className="w-[600px]">
          <TableBody>
            <TableRow>
              <TableCell>One</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>,
    );
    const viewport = screen.getByRole("table").element().parentElement?.parentElement;
    expect(viewport?.clientWidth).toBe(200);
    expect(viewport?.scrollWidth).toBe(600);
    await expect.poll(() => viewport?.tabIndex).toBe(0);
  });

  it.each(looks)("has no accessibility problems in $theme $palette $mode", async (look) => {
    applyLook(look);
    const screen = await render(
      <div className="bg-background text-foreground">{invoices({ striped: true })}</div>,
    );
    await expectAccessible(screen.container);
  });
});
