import { iconSize } from "./icon-size";

/** Fades something that opens over the page, at the theme's speed. */
export const fade =
  "transition-opacity duration-(--ui-motion-duration) data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none";

/** The box shared by popups that hold a list: Menu and the Select options. */
export const listPopup = [
  "max-h-(--available-height) overflow-y-auto border-theme border-solid rounded-theme border-border bg-surface p-1 font-body text-surface-foreground shadow-theme outline-hidden",
  fade,
];

/** One row in that list. */
export const listPopupItem = [
  iconSize,
  "flex min-h-9 cursor-pointer items-center justify-between gap-4 rounded-theme-sm px-2 text-base outline-hidden select-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-highlighted:bg-muted",
];
