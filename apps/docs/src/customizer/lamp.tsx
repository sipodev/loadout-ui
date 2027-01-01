import { clsx } from "clsx";
import { Switch } from "@/components/ui/switch";
import type { Loadout } from "loadoutui/loadout";
import { Lightbulb, LightbulbOff } from "lucide-react";

/** Light and dark, as a lamp that is on or off. */
export function Lamp({
  loadout,
  onChange,
  compact = false,
}: {
  loadout: Loadout;
  onChange: (loadout: Loadout) => void;
  /** Hides the word on narrow screens. */
  compact?: boolean;
}) {
  const on = loadout.mode === "light";
  const Icon = on ? Lightbulb : LightbulbOff;
  return (
    <Switch
      className="shrink-0 items-center self-center"
      checked={on}
      onCheckedChange={(checked) => onChange({ ...loadout, mode: checked ? "light" : "dark" })}
    >
      <Icon className="size-4" />
      <span className={clsx(compact && "max-lg:sr-only")}>Lamp</span>
    </Switch>
  );
}
