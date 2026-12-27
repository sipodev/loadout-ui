/** The box shared by everything a person fills in: Input, Textarea and the Select trigger. */
export const controlBox = [
  "w-full border-theme border-solid rounded-theme border-input bg-input-background px-3 font-body text-base text-foreground focus-ring",
  "transition-[border-color,box-shadow] duration-(--ui-motion-duration) motion-reduce:transition-none",
  "data-invalid:border-destructive-text",
  "data-disabled:cursor-not-allowed data-disabled:opacity-50",
];
