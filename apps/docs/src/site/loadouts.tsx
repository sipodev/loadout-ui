import {
  createContext,
  type ReactNode,
  use,
  useEffect,
  useLayoutEffect,
  useMemo,
  useReducer,
} from "react";
import { type Loadout, loadoutVariables } from "loadoutui/loadout";

import {
  type Action,
  reducer,
  restoreLoadouts,
  saveLoadouts,
  type State,
} from "../customizer/saved-loadouts";
import { scopeOf, takeOff, wear } from "../customizer/scope";

interface Loadouts {
  state: State;
  dispatch: (action: Action) => void;
  /** The active loadout, which the page wears. */
  loadout: Loadout;
}

const LoadoutsContext = createContext<Loadouts | undefined>(undefined);

/** Lets the pages inside wear the loadouts from the customizer. */
export function LoadoutsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, restoreLoadouts);
  const saved = state.saved[state.active];
  if (!saved) throw new Error("There is always an active loadout");
  const loadout = saved.present;

  useEffect(() => saveLoadouts(state), [state]);

  // The html element wears it the way it would in a project, so popups get the same look.
  useLayoutEffect(() => {
    const root = document.documentElement;
    const style = { ...loadoutVariables(loadout), "font-size": `${loadout.textSize}%` };
    wear(root, { attributes: scopeOf(loadout).attributes, style });
    // For the script in index.html, which sets the look before the first paint of the next visit.
    try {
      const { theme, palette, mode } = loadout;
      localStorage.setItem("loadoutui-look", JSON.stringify({ theme, palette, mode }));
    } catch {
      // Storage is turned off. The next visit then starts in the standard look.
    }
    return () => takeOff(root);
  }, [loadout]);

  const value = useMemo(() => ({ state, dispatch, loadout }), [state, loadout]);
  return <LoadoutsContext value={value}>{children}</LoadoutsContext>;
}

export function useLoadouts(): Loadouts {
  const loadouts = use(LoadoutsContext);
  if (!loadouts) throw new Error("useLoadouts needs a LoadoutsProvider around it");
  return loadouts;
}
