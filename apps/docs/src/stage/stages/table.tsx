import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { offOn } from "../on-off";
import { defineStage, file, importOf, tag } from "../stage";

const invoices = [
  { id: "INV-103", amount: "€250" },
  { id: "INV-102", amount: "€120" },
  { id: "INV-101", amount: "€80" },
];

export const table = defineStage({
  options: [
    {
      id: "size",
      label: "Size",
      side: "left",
      choices: ["sm", "md"],
      initial: "md",
      hint: "Use sm to fit many rows on the screen.",
    },
    {
      id: "striped",
      label: "Striped",
      side: "left",
      choices: offOn,
      hint: "Helps people follow a row in a wide table.",
    },
    {
      id: "caption",
      label: "Caption",
      side: "right",
      choices: offOn,
      initial: "On",
      hint: "Without one, name the table with aria-label.",
    },
  ],
  render: ({ size, striped, caption }, small) => (
    <div className={small ? "w-44" : "min-h-54 w-72 max-w-full"}>
      <Table
        size={size}
        striped={striped === "On"}
        {...(caption === "Off" && { "aria-label": "Invoices" })}
      >
        {caption === "On" && <TableCaption>Invoices</TableCaption>}
        <TableHeader>
          <TableRow>
            <TableHead>Number</TableHead>
            <TableHead numeric>Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map(({ id, amount }) => (
            <TableRow key={id}>
              <TableHead scope="row">{id}</TableHead>
              <TableCell numeric>{amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
  code: ({ size, striped, caption }) =>
    file(
      [
        importOf(
          "Table",
          "TableBody",
          caption === "On" && "TableCaption",
          "TableCell",
          "TableHead",
          "TableHeader",
          "TableRow",
        ),
      ],
      tag(
        "Table",
        [
          caption === "Off" && 'aria-label="Invoices"',
          size !== "md" && `size="${size}"`,
          striped === "On" && "striped",
        ],
        caption === "On" && tag("TableCaption", [], "Invoices"),
        tag(
          "TableHeader",
          [],
          tag(
            "TableRow",
            [],
            tag("TableHead", [], "Number"),
            tag("TableHead", ["numeric"], "Amount"),
          ),
        ),
        tag(
          "TableBody",
          [],
          tag(
            "TableRow",
            [],
            tag("TableHead", ['scope="row"'], "INV-103"),
            tag("TableCell", ["numeric"], "€250"),
          ),
        ),
      ),
    ),
  zoom: 1.15,
  keyboard: "Tab reaches what is in it, and arrows scroll a wide one",
  colors: () => ["foreground", "background"],
  since: "0.8.0",
});
