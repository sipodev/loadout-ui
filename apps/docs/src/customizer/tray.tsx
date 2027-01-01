import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { customPalette, type Loadout } from "loadoutui/loadout";
import { Check } from "lucide-react";

import { type GearSlot, type Item, itemsFor, labelOfSlot } from "./gear";
import { frame, GearItem } from "./gear-item";

/** How many places the bag has. The ones without an item show as empty. */
const places = 8;

const box = "w-17 text-[4.25rem] lg:w-24 lg:text-[6rem]";

/** The items for the open slot. Pointing at one tries it on, and clicking equips it. */
export function Tray({
  slot,
  loadout,
  onTry,
  onEquip,
  onDrag,
  onColor,
}: {
  slot: GearSlot;
  loadout: Loadout;
  onTry: (item: Item | undefined) => void;
  onEquip: (item: Item) => void;
  onDrag: (item: Item | undefined) => void;
  onColor: (color: string) => void;
}) {
  const items = itemsFor(slot, loadout);
  const [tried, setTried] = useState<number>();
  const list = useRef<HTMLUListElement>(null);
  const label = labelOfSlot(slot);
  const picksColor = slot === "palette" && loadout.palette === "custom";

  // On a phone the row scrolls, so bring the equipped item into view.
  useEffect(() => {
    const row = list.current?.parentElement;
    const item = list.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (row && item) row.scrollLeft = item.offsetLeft - row.clientWidth / 2 + item.offsetWidth / 2;
  }, []);

  function tryOn(index: number | undefined) {
    setTried(index);
    onTry(index === undefined ? undefined : items[index]);
  }

  return (
    <section
      id="tray"
      aria-label="Inventory"
      className="flex min-w-0 grow flex-col gap-1.5 p-2 lg:gap-2 lg:p-4"
    >
      <div className="flex items-baseline gap-3 px-1">
        <h2 className="text-sm font-semibold">{label}</h2>
        <p className="text-xs text-muted-foreground max-lg:hidden">
          Hover to try, click to equip, or drag onto the slot.
        </p>
      </div>
      <div className="relative flex gap-1.5 overflow-x-auto p-1 lg:gap-2">
        <ul ref={list} className="flex gap-1.5 lg:gap-2">
          {items.map((item, index) => (
            <li key={item.label}>
              <button
                type="button"
                aria-pressed={item.equipped}
                draggable
                onClick={() => onEquip(item)}
                onFocus={() => tryOn(index)}
                onBlur={() => tryOn(undefined)}
                onPointerEnter={() => tryOn(index)}
                onPointerLeave={() => tryOn(undefined)}
                onDragStart={(event) => {
                  // Firefox only starts a drag that carries something.
                  event.dataTransfer.setData("text/plain", item.label);
                  tryOn(undefined);
                  onDrag(item);
                }}
                onDragEnd={() => onDrag(undefined)}
                className="flex cursor-pointer flex-col items-center gap-1 rounded-theme focus-ring"
              >
                <span
                  className={frame(
                    item.equipped,
                    clsx(box, "aspect-square", tried === index && "border-dashed"),
                  )}
                >
                  <GearItem slot={slot} loadout={item.loadout} />
                </span>
                <span className="flex h-10 w-17 flex-col items-center gap-0.5 text-xs leading-tight lg:w-24">
                  {item.label}
                  {item.equipped ? (
                    <span className="flex items-center gap-0.5 font-semibold">
                      <Check className="size-3" />
                      Equipped
                    </span>
                  ) : (
                    tried === index && <span className="font-semibold">Trying</span>
                  )}
                </span>
              </button>
            </li>
          ))}
        </ul>
        {picksColor && <OwnColor loadout={loadout} onColor={onColor} />}
        {Array.from(
          { length: Math.max(0, places - items.length - (picksColor ? 2 : 0)) },
          (_, i) => (
            <span
              key={i}
              className={clsx(
                box,
                "aspect-square shrink-0 self-start rounded-theme border-theme border-dashed border-border opacity-50",
              )}
            />
          ),
        )}
      </div>
    </section>
  );
}

/** Six digits, with or without the #. */
const toColor = (text: string) => {
  const digits = /^#?([0-9a-f]{6})$/i.exec(text.trim())?.[1];
  return digits && `#${digits.toLowerCase()}`;
};

/** The colour picker and the hex field for "Your own colour". */
function OwnColor({
  loadout: { theme, mode, color = "" },
  onColor,
}: {
  loadout: Loadout;
  onColor: (color: string) => void;
}) {
  const [text, setText] = useState(color);
  const valid = toColor(text) !== undefined;
  // Undo, or the picker, can change the colour from outside the field.
  const [shownColor, setShownColor] = useState(color);
  if (shownColor !== color) {
    setShownColor(color);
    if (toColor(text) !== color) setText(color);
  }

  return (
    <fieldset aria-label="Your own colour" className="flex w-56 shrink-0 flex-col gap-1.5">
      <div className="flex items-start gap-2">
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Colour
          <input
            type="color"
            value={color}
            onChange={(event) => onColor(event.target.value)}
            className="h-10 w-12 cursor-pointer rounded-theme-sm border-theme border-solid border-input bg-input-background p-1 focus-ring"
          />
        </label>
        <Field label="Hex" className="min-w-0 grow" {...(!valid && { error: "Use six digits." })}>
          <Input
            value={text}
            spellCheck={false}
            autoComplete="off"
            maxLength={7}
            onChange={(event) => {
              setText(event.target.value);
              const next = toColor(event.target.value);
              if (next) onColor(next);
            }}
          />
        </Field>
      </div>
      <output className="text-xs">
        {valid && customPalette(theme, mode, color).adjusted && "Adjusted so text stays readable"}
      </output>
    </fieldset>
  );
}
