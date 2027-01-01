import { useState } from "react";

import { startingGear } from "@/lib/gear";
import { InventoryTable } from "@/components/inventory-table";
import { ItemDialog } from "@/components/item-dialog";
import { SettingsCard } from "@/components/settings-card";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";

export function Inventory() {
  const [gear, setGear] = useState(startingGear);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());

  function dropSelected() {
    setGear(gear.filter(({ id }) => !selected.has(id)));
    setSelected(new Set());
  }

  return (
    <div className="grid gap-6">
      <title>Inventory | My app</title>
      <div className="flex flex-wrap items-center gap-3">
        <Heading level={1} size="xl" className="mr-auto">
          Inventory
        </Heading>
        <Button
          variant="secondary"
          disabled={selected.size === 0}
          focusableWhenDisabled
          onClick={dropSelected}
        >
          Drop selected
        </Button>
        <ItemDialog onAdd={(item) => setGear([...gear, item])} />
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
        <InventoryTable gear={gear} selected={selected} onSelect={setSelected} />
        <SettingsCard />
      </div>
    </div>
  );
}
