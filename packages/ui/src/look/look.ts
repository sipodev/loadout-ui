import { useSyncExternalStore } from "react";

import { type ThemeId, themes } from "../themes";

/** A theme and one of its palettes. */
export interface Look {
  theme: ThemeId;
  palette: string;
}

/** Where the look is saved in localStorage. */
const storageKey = "loadoutui-look";

const listeners = new Set<() => void>();

const defaultPalette = (theme: ThemeId) =>
  themes.find(({ id }) => id === theme)?.palettes[0].id ?? "";

const defaultLook: Look = { theme: themes[0].id, palette: themes[0].palettes[0].id };

/** Fills in the default palette, and returns nothing for a theme the library doesn't have. */
function toLook(value: { theme?: unknown; palette?: unknown } | null): Look | undefined {
  const theme = themes.find(({ id }) => id === value?.theme);
  if (!theme) return undefined;
  const palette = theme.palettes.find(({ id }) => id === value?.palette) ?? theme.palettes[0];
  return { theme: theme.id, palette: palette.id };
}

function savedLook(): Look | undefined {
  try {
    return toLook(JSON.parse(localStorage.getItem(storageKey) ?? "null"));
  } catch {
    // Storage is turned off, or holds something else.
    return undefined;
  }
}

function show(look: Look) {
  Object.assign(document.documentElement.dataset, look);
  for (const listener of listeners) listener();
}

/**
 * Shows the look this visitor picked before, or `fallback` for a new visitor. Call it once, before
 * the first render.
 */
export function restoreLook(fallback: { theme: ThemeId; palette?: string } = defaultLook): void {
  show(savedLook() ?? toLook(fallback) ?? defaultLook);
}

/** Shows a look and remembers it for the next visit. Without a palette it uses the theme's first. */
export function setLook({
  theme,
  palette = defaultPalette(theme),
}: {
  theme: ThemeId;
  palette?: string;
}): void {
  const look = { theme, palette };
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

/** One value that stays equal while the look does, which useSyncExternalStore needs. */
const snapshot = () => JSON.stringify(toLook(document.documentElement.dataset) ?? defaultLook);
const serverSnapshot = () => JSON.stringify(defaultLook);

/** The look the page has now, kept up to date. Change it with `setLook`. */
export function useLook(): Look {
  return JSON.parse(useSyncExternalStore(subscribe, snapshot, serverSnapshot)) as Look;
}
