export interface Gear {
  id: string;
  name: string;
  slot: string;
  weight: number;
  notes: string;
}

export const slots = [
  { value: "weapon", label: "Weapon" },
  { value: "armor", label: "Armor" },
  { value: "tool", label: "Tool" },
];

export const slotLabel = (slot: string) => slots.find(({ value }) => value === slot)?.label ?? "";

/** What the example starts with. Replace it with your own data. */
export const startingGear: Gear[] = [
  { id: "1", name: "Iron sword", slot: "weapon", weight: 3.2, notes: "" },
  { id: "2", name: "Leather vest", slot: "armor", weight: 4.5, notes: "" },
  { id: "3", name: "Grappling hook", slot: "tool", weight: 1.8, notes: "Rope included" },
  { id: "4", name: "Short bow", slot: "weapon", weight: 1.1, notes: "" },
  { id: "5", name: "Lantern", slot: "tool", weight: 0.9, notes: "" },
];
