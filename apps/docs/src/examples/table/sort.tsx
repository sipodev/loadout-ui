import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const files = [
  { name: "Photo", size: 2400 },
  { name: "Notes", size: 12 },
  { name: "Video", size: 98000 },
];

type Column = "name" | "size";

export default function SortExample() {
  const [column, setColumn] = useState<Column>("name");
  const [descending, setDescending] = useState(false);

  const sorted = files.toSorted((a, b) => {
    const order = column === "name" ? a.name.localeCompare(b.name) : a.size - b.size;
    return descending ? -order : order;
  });

  const sortBy = (next: Column) =>
    ({
      sort: next !== column ? "none" : descending ? "descending" : "ascending",
      onSort: () => {
        setColumn(next);
        setDescending(next === column && !descending);
      },
    }) as const;

  return (
    <Table aria-label="Files">
      <TableHeader>
        <TableRow>
          <TableHead {...sortBy("name")}>Name</TableHead>
          <TableHead numeric {...sortBy("size")}>
            Size in KB
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sorted.map(({ name, size }) => (
          <TableRow key={name}>
            <TableHead scope="row">{name}</TableHead>
            <TableCell numeric>{size}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
