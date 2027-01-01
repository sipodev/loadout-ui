import { useState } from "react";
import { Select } from "@/components/ui/select";

type Order = "name" | "date" | "size";

const orders = [
  { value: "name", label: "Name" },
  { value: "date", label: "Date added" },
  { value: "size", label: "File size" },
] as const;

export default function ControlledExample() {
  const [order, setOrder] = useState<Order>("date");

  return (
    <>
      <Select
        aria-label="Sort by"
        items={orders}
        value={order}
        onValueChange={setOrder}
        className="w-48"
      />
      <p>Sorted by {order}.</p>
    </>
  );
}
