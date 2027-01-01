import { useState } from "react";
import { IconButton, Input, Tooltip } from "loadoutui";
import { Pencil } from "lucide-react";

import { Gem } from "../site/logo";
import { frame, InLoadout } from "./gear-item";
import { nameLength, type State } from "./saved-loadouts";

/** The three saved loadouts. Each keeps its own look and a name people can change. */
export function LoadoutTabs({
  state: { active, saved },
  onSwitch,
  onRename,
}: {
  state: State;
  onSwitch: (index: number) => void;
  /** Leave it out where names can't be changed. */
  onRename?: (index: number, name: string) => void;
}) {
  const [renaming, setRenaming] = useState<number>();

  return (
    <fieldset
      aria-label="Saved loadouts"
      className="flex min-w-0 items-center gap-1 max-lg:order-last max-lg:w-full lg:mr-auto"
    >
      {saved.map(({ name, present }, index) =>
        index === renaming ? (
          <Input
            key={index}
            aria-label={`Name of loadout ${index + 1}`}
            defaultValue={name}
            maxLength={nameLength}
            autoComplete="off"
            className="h-9 min-w-0 max-lg:grow lg:w-40"
            ref={(input) => input?.focus()}
            onFocus={(event) => event.target.select()}
            onBlur={(event) => {
              onRename?.(index, event.target.value);
              setRenaming(undefined);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") event.currentTarget.blur();
              if (event.key === "Escape") setRenaming(undefined);
            }}
          />
        ) : (
          <button
            key={index}
            type="button"
            aria-pressed={index === active}
            aria-keyshortcuts={String(index + 1)}
            title={`Press ${index + 1} to switch to this loadout`}
            onClick={() => onSwitch(index)}
            onDoubleClick={() => onRename && setRenaming(index)}
            className={frame(
              index === active,
              "h-9 min-w-0 flex-1 gap-1.5 px-1.5 text-sm focus-ring lg:w-40 lg:flex-none lg:px-2.5",
            )}
          >
            <InLoadout loadout={present} className="shrink-0">
              <Gem className="size-3.5" />
            </InLoadout>
            <span className="grow truncate text-left">{name}</span>
          </button>
        ),
      )}
      {onRename && (
        <Tooltip content="Rename this loadout">
          <IconButton
            variant="ghost"
            size="sm"
            aria-label={`Rename ${saved[active]?.name}`}
            onClick={() => setRenaming(active)}
          >
            <Pencil />
          </IconButton>
        </Tooltip>
      )}
    </fieldset>
  );
}
