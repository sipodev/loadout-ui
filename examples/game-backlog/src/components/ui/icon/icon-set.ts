import type { ComponentType } from "react";

/** The icons the components draw themselves. Each is a component that takes a className. */
export interface IconSet {
  /** A ticked Checkbox, a picked option and a success message. */
  check: IconComponent;
  /** A Checkbox that is partly on. */
  minus: IconComponent;
  /** The close button of a Dialog and a message. */
  close: IconComponent;
  /** An error message. */
  alert: IconComponent;
  /** Every arrow, such as the one on a Select. It's turned where it points another way. */
  chevronDown: IconComponent;
  /** The button of a DatePicker. */
  calendar: IconComponent;
}

export type IconComponent = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;
