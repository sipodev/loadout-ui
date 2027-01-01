import { Badge } from "@/components/ui/badge";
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

const invoices = [
  { id: "INV-103", status: "Open", amount: "€250.00" },
  { id: "INV-102", status: "Paid", amount: "€120.00" },
  { id: "INV-101", status: "Paid", amount: "€80.00" },
];

export default function BasicExample() {
  return (
    <Table>
      <TableCaption>Invoices from this month</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead numeric>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map(({ id, status, amount }) => (
          <TableRow key={id}>
            <TableHead scope="row">{id}</TableHead>
            <TableCell>
              <Badge variant={status === "Open" ? "primary" : "secondary"}>{status}</Badge>
            </TableCell>
            <TableCell numeric>{amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHead scope="row" colSpan={2}>
            Total
          </TableHead>
          <TableCell numeric>€450.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
