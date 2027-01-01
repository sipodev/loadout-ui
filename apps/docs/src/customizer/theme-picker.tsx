import { clsx } from "clsx";
import type { Loadout } from "loadoutui/loadout";
import { type ThemeId, themes } from "loadoutui/themes";

import { standardLoadout } from "./gear";
import { frame, MiniRig } from "./gear-item";
import { titleStyle } from "./scope";

/** The themes, each named in its own title font. */
export function ThemePicker({
  loadout,
  compact = false,
  onPick,
}: {
  loadout: Loadout;
  /** Without the tiny pictures, for the bar below the example blocks. */
  compact?: boolean;
  onPick: (theme: ThemeId) => void;
}) {
  return (
    <fieldset
      aria-label="Theme"
      className={clsx("flex gap-1.5", compact ? "shrink-0" : "min-w-0 max-lg:grow lg:gap-2")}
    >
      {themes.map(({ id, label }) => {
        const standard = standardLoadout(id, loadout.mode);
        const checked = id === loadout.theme;
        return (
          <label
            key={id}
            className={frame(
              checked,
              clsx(
                "relative h-10 gap-3",
                compact ? "px-2.5" : "max-lg:grow max-lg:px-1 lg:h-14 lg:w-48 lg:pr-6",
              ),
            )}
          >
            {/* Covers the whole label, so its focus ring does too. */}
            <input
              type="radio"
              name="theme"
              checked={checked}
              onChange={() => onPick(id)}
              className="absolute inset-0 cursor-pointer appearance-none rounded-theme focus-ring"
            />
            {!compact && <MiniRig loadout={standard} className="max-lg:hidden" />}
            <span className="truncate" style={titleStyle(standard, compact ? "0.8125rem" : "1em")}>
              {label}
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
