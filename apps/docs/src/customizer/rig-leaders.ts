import { gear, type GearSlot } from "./gear";
import type { LeaderSpec } from "./leaders";

/** The parts of the rig each slot changes. They get corner marks while the slot is open. */
export const parts: Record<GearSlot, readonly string[]> = {
  titleFont: ["heading"],
  baseFont: ["body", "input"],
  textSize: ["text"],
  palette: ["primary", "badge", "progress"],
  icons: ["glyph", "input-icon"],
  corners: ["rig", "primary", "input"],
};

/** Where a slot's line ends, on the first of its parts. */
const endOf: Record<GearSlot, LeaderSpec<GearSlot>["end"]> = {
  titleFont: ({ x, y, height }) => ({ x: x - 8, y: y + height / 2 }),
  baseFont: ({ x, y, height }) => ({ x: x - 8, y: y + height / 2 }),
  textSize: ({ x, y, height }) => ({ x: x + 14, y: y + height + 9 }),
  palette: ({ x, y, width, height }) => ({ x: x + width + 8, y: y + height / 2 }),
  icons: ({ x, y, width, height }) => ({ x: x + width + 4, y: y + height / 2 }),
  corners: ({ x, y, width, height }) => ({ x: x + width, y: y + height }),
};

/** The lines from the slots to the rig. */
export const rigLeaders: readonly LeaderSpec<GearSlot>[] = gear.map(({ id, side }) => ({
  id,
  side,
  part: parts[id][0] ?? "rig",
  end: endOf[id],
}));
