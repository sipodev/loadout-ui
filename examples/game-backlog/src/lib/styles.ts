/** Gives icons inside a control the size of its text, unless they have a size class of their own. */
export const iconSize = "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

/** The theme's heading font, without a size. */
export const headingFont =
  "font-display leading-tight font-(weight:--ui-display-weight) tracking-(--ui-display-tracking)";

/** The heading style shared by CardTitle and DialogTitle. */
export const titleStyles = `text-display-sm ${headingFont}`;

/** The box shared by everything a person fills in: Input, Textarea and the Select trigger. */
export const controlBox = [
  "w-full border-theme border-solid rounded-theme border-input bg-input-background px-3 font-body text-base text-foreground focus-ring",
  "transition-[border-color,box-shadow] duration-(--ui-motion-duration) motion-reduce:transition-none",
  "data-invalid:border-destructive-text",
  "data-disabled:cursor-not-allowed data-disabled:opacity-50",
];

/** The label around a Checkbox, Radio or Switch, which makes its text clickable too. */
export const optionLabel =
  "inline-flex cursor-pointer items-start gap-2 self-start font-body text-base has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50";

/** The box of a Checkbox, Radio or Switch, and how it looks when it's on. */
export const optionBox = [
  "shrink-0 border-theme border-solid border-input bg-input-background focus-ring",
  // The ring colour, unlike primary, always stands out from the page.
  "data-checked:border-ring data-checked:bg-primary",
  "data-invalid:border-destructive-text",
];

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
