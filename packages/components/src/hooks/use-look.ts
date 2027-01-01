import { useSyncExternalStore } from "react";

import { type Mode, type ThemeId, themes } from "loadoutui/themes";

/** A theme, one of its palettes, and whether it shows light or dark. */
export interface Look {
  theme: ThemeId;
  palette: string;
  mode: Mode;
}

/** A look whose mode is set only if someone chose it. Without one, the palette's own mode shows. */
type ChosenLook = Omit<Look, "mode"> & { mode?: Mode };

/** Where the look is saved in localStorage. */
const storageKey = "loadoutui-look";

const listeners = new Set<() => void>();

const defaultPalette = (theme: ThemeId) =>
  themes.find(({ id }) => id === theme)?.palettes[0].id ?? "";

const defaultLook: ChosenLook = { theme: themes[0].id, palette: themes[0].palettes[0].id };

/** Fills in the default palette, and returns nothing for a theme the library doesn't have. */
function toLook(
  value: { theme?: unknown; palette?: unknown; mode?: unknown } | null,
): ChosenLook | undefined {
  const theme = themes.find(({ id }) => id === value?.theme);
  if (!theme) return undefined;
  const palette = theme.palettes.find(({ id }) => id === value?.palette) ?? theme.palettes[0];
  const look = { theme: theme.id, palette: palette.id };
  const mode = value?.mode;
  return mode === "light" || mode === "dark" ? { ...look, mode } : look;
}

function savedLook(): ChosenLook | undefined {
  try {
    return toLook(JSON.parse(localStorage.getItem(storageKey) ?? "null"));
  } catch {
    // Storage is turned off, or holds something else.
    return undefined;
  }
}

/** The look the page's attributes ask for. */
const shownLook = () => toLook(document.documentElement.dataset) ?? defaultLook;

function show(look: ChosenLook) {
  const { dataset } = document.documentElement;
  if (!look.mode) delete dataset.mode;
  Object.assign(dataset, look);
  for (const listener of listeners) listener();
}

/**
 * Shows the look this visitor picked before. A new visitor gets `fallback`, or else the look that
 * the html element has. Call it once, before the first render.
 */
export function restoreLook(fallback?: { theme: ThemeId; palette?: string; mode?: Mode }): void {
  const look = savedLook() ?? toLook(fallback ?? null);
  if (look) show(look);
  // Leaves the page alone if it has a look, because that can be a palette of its own.
  else if (!toLook(document.documentElement.dataset)) show(defaultLook);
}

/**
 * Changes the look and remembers it for the next visit. What you leave out stays the same, except
 * that a theme without a palette uses that theme's first.
 */
export function setLook({
  theme,
  palette,
  mode,
}: {
  theme?: ThemeId;
  palette?: string;
  mode?: Mode;
}): void {
  const current = shownLook();
  const look: ChosenLook = {
    ...current,
    theme: theme ?? current.theme,
    palette: palette ?? (theme ? defaultPalette(theme) : current.palette),
    ...(mode && { mode }),
  };
  try {
    localStorage.setItem(storageKey, JSON.stringify(look));
  } catch {
    // Storage is turned off. The look then lasts until the page reloads.
  }
  show(look);
}

/** Follows a change made in another tab of the same site. */
function onStorage(event: StorageEvent) {
  if (event.key === storageKey) restoreLook();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Fills in the palette's own mode if nobody chose one. */
function withMode(look: ChosenLook): Look {
  const palettes = themes.find(({ id }) => id === look.theme)?.palettes;
  const ownMode = palettes?.find(({ id }) => id === look.palette)?.mode ?? "light";
  return { ...look, mode: look.mode ?? ownMode };
}

/** One value that stays equal while the look does, which useSyncExternalStore needs. */
const snapshot = () => JSON.stringify(withMode(shownLook()));
const serverSnapshot = () => JSON.stringify(withMode(defaultLook));

/** The look the page has now, kept up to date. Change it with `setLook`. */
export function useLook(): Look {
  return JSON.parse(useSyncExternalStore(subscribe, snapshot, serverSnapshot)) as Look;
}
