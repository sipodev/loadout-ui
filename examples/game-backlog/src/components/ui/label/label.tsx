import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../../lib/utils";

export const labelStyles = "font-body text-sm font-medium data-disabled:opacity-50";

export type LabelProps = ComponentProps<"label">;

/** A label on its own, for layouts Field doesn't cover. Point htmlFor at the control's id. */
export function Label({ className, ...props }: LabelProps): ReactElement {
  // oxlint-disable-next-line jsx-a11y/label-has-associated-control -- the caller sets htmlFor
  return <label {...props} className={cn(labelStyles, className)} />;
}
