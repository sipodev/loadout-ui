import { iconSize } from "./icon-size";

/** Fades something that opens over the page, at the theme's speed. */
export const fade =
  "transition-opacity duration-(--ui-motion-duration) data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none";

/** The box shared by everything that opens beside its trigger. */
export const popupBox = [
  "max-h-(--available-height) max-w-(--available-width) overflow-y-auto scrollbar-theme border-theme border-solid rounded-theme border-border bg-surface font-body text-surface-foreground shadow-theme outline-hidden",
  fade,
];

/** That box for a list: Menu, and the options of Select and Combobox. */
export const listPopup = [popupBox, "p-1"];

/** One row in that list. */
export const listPopupItem = [
  iconSize,
  "flex min-h-9 cursor-pointer items-center justify-between gap-4 rounded-theme-sm px-2 text-base outline-hidden select-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-highlighted:bg-muted",
];
