import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const people = [
  { name: "Ada", role: "Owner" },
  { name: "Grace", role: "Editor" },
  { name: "Alan", role: "Viewer" },
];

export default function SelectExample() {
  const [picked, setPicked] = useState(["Grace"]);

  return (
    <Table aria-label="Team">
      <TableHeader>
        <TableRow>
          <TableHead className="w-10">
            <Checkbox
              aria-label="Pick everyone"
              checked={picked.length === people.length}
              indeterminate={picked.length > 0 && picked.length < people.length}
              onCheckedChange={(all) => setPicked(all ? people.map(({ name }) => name) : [])}
            />
          </TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Role</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {people.map(({ name, role }) => (
          <TableRow key={name} selected={picked.includes(name)}>
            <TableCell>
              <Checkbox
                aria-label={`Pick ${name}`}
                checked={picked.includes(name)}
                onCheckedChange={(on) =>
                  setPicked(on ? [...picked, name] : picked.filter((other) => other !== name))
                }
              />
            </TableCell>
            <TableHead scope="row">{name}</TableHead>
            <TableCell>{role}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
