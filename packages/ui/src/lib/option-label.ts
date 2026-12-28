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
