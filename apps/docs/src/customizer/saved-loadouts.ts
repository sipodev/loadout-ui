import { decodeLoadout, encodeLoadout, type Loadout } from "loadoutui/loadout";

import { isSame, standardLoadout } from "./gear";

const storageKey = "loadoutui-customizer";
export const nameLength = 24;

/** One of the three loadouts, with its own steps to undo. */
interface SavedLoadout {
  name: string;
  past: readonly Loadout[];
  present: Loadout;
  future: readonly Loadout[];
}

export interface State {
  active: number;
  saved: readonly SavedLoadout[];
  /** The last thing that changed. Quick changes to the same thing are one step to undo. */
  last?: { key: string; at: number };
}

export type Action =
  | { type: "change"; loadout: Loadout; key?: string }
  | { type: "undo" }
  | { type: "redo" }
  | { type: "switch"; index: number }
  | { type: "rename"; index: number; name: string };

const fresh = (loadout: Loadout, index: number, name?: unknown): SavedLoadout => ({
  name: cleanName(name, index),
  past: [],
  present: loadout,
  future: [],
});

const cleanName = (name: unknown, index: number) =>
  (typeof name === "string" && name.trim().slice(0, nameLength)) || `Loadout ${index + 1}`;

/** One of each theme. */
const firstLoadouts = [
  standardLoadout("basic", "light"),
  standardLoadout("retro", "dark"),
  standardLoadout("terminal", "dark"),
];

function change(state: State, update: (saved: SavedLoadout) => SavedLoadout): State {
  const { last: _, ...rest } = state;
  return {
    ...rest,
    saved: state.saved.map((saved, index) => (index === state.active ? update(saved) : saved)),
  };
}

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "change": {
      const { loadout, key } = action;
      const current = state.saved[state.active];
      if (!current || isSame(current.present, loadout)) return state;
      const now = Date.now();
      const sameStep = key !== undefined && key === state.last?.key && now - state.last.at < 1000;
      const next = change(state, (saved) => ({
        ...saved,
        past: sameStep ? saved.past : [...saved.past, saved.present].slice(-100),
        present: loadout,
        future: [],
      }));
      return key === undefined ? next : { ...next, last: { key, at: now } };
    }
    case "undo":
      return change(state, (saved) => {
        const previous = saved.past.at(-1);
        if (!previous) return saved;
        return {
          ...saved,
          past: saved.past.slice(0, -1),
          present: previous,
          future: [saved.present, ...saved.future],
        };
      });
    case "redo":
      return change(state, (saved) => {
        const [next, ...future] = saved.future;
        if (!next) return saved;
        return { ...saved, past: [...saved.past, saved.present], present: next, future };
      });
    case "switch":
      return { active: action.index, saved: state.saved };
    case "rename":
      return {
        ...state,
        saved: state.saved.map((saved, index) =>
          index === action.index ? { ...saved, name: cleanName(action.name, index) } : saved,
        ),
      };
  }
}

function read(): { active?: unknown; names?: unknown; codes?: unknown } {
  try {
    return JSON.parse(localStorage.getItem(storageKey) ?? "{}") ?? {};
  } catch {
    // Storage is turned off, or holds something else.
    return {};
  }
}

/** The loadouts from the last visit, or one of each theme. */
export function restoreLoadouts(): State {
  const { active, names, codes } = read();
  return {
    active: active === 1 || active === 2 ? active : 0,
    saved: firstLoadouts.map((first, index) => {
      const code: unknown = Array.isArray(codes) ? codes[index] : undefined;
      const loadout = typeof code === "string" ? decodeLoadout(code) : undefined;
      return fresh(loadout ?? first, index, Array.isArray(names) ? names[index] : undefined);
    }),
  };
}

export function saveLoadouts({ active, saved }: State): void {
  const names = saved.map(({ name }) => name);
  const codes = saved.map(({ present }) => encodeLoadout(present));
  try {
    localStorage.setItem(storageKey, JSON.stringify({ active, names, codes }));
  } catch {
    // Storage is turned off. The loadouts then last until the page reloads.
  }
}
