import { useState } from "react";

import { type Gear, slotLabel } from "@/lib/gear";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Column = "name" | "weight";

interface InventoryTableProps {
  gear: readonly Gear[];
  selected: ReadonlySet<string>;
  onSelect: (selected: Set<string>) => void;
}

/** A table that people can sort, with a checkbox for each row. */
export function InventoryTable({ gear, selected, onSelect }: InventoryTableProps) {
  const [sort, setSort] = useState<{ by: Column; up: boolean }>({ by: "name", up: true });
  const rows = gear.toSorted((a, b) => {
    const order = sort.by === "name" ? a.name.localeCompare(b.name) : a.weight - b.weight;
    return sort.up ? order : -order;
  });
  const total = gear.reduce((sum, { weight }) => sum + weight, 0);

  const sortBy = (by: Column) => ({
    sort:
      sort.by !== by
        ? ("none" as const)
        : sort.up
          ? ("ascending" as const)
          : ("descending" as const),
    onSort: () => setSort({ by, up: sort.by === by ? !sort.up : true }),
  });

  function toggle(id: string, on: boolean) {
    const next = new Set(selected);
    if (on) next.add(id);
    else next.delete(id);
    onSelect(next);
  }

  return (
    <Table>
      <TableCaption>Your gear</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12">
            <Checkbox
              aria-label="Select everything"
              checked={gear.length > 0 && selected.size === gear.length}
              indeterminate={selected.size > 0 && selected.size < gear.length}
              onCheckedChange={(on) => onSelect(new Set(on ? gear.map(({ id }) => id) : []))}
            />
          </TableHead>
          <TableHead {...sortBy("name")}>Name</TableHead>
          <TableHead>Slot</TableHead>
          <TableHead numeric {...sortBy("weight")}>
            Weight (kg)
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(({ id, name, slot, weight }) => (
          <TableRow key={id} selected={selected.has(id)}>
            <TableCell>
              <Checkbox
                aria-label={`Select ${name}`}
                checked={selected.has(id)}
                onCheckedChange={(on) => toggle(id, on)}
              />
            </TableCell>
            <TableHead scope="row">{name}</TableHead>
            <TableCell>{slotLabel(slot)}</TableCell>
            <TableCell numeric>{weight.toFixed(1)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell />
          <TableHead scope="row">Total</TableHead>
          <TableCell />
          <TableCell numeric>{total.toFixed(1)}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
