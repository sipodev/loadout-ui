import type { ComponentProps } from "react";

import type { IconSet } from "./icon-set";

function Icon(props: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      {...props}
    />
  );
}

function CheckIcon(props: ComponentProps<"svg">) {
  return (
    <Icon {...props}>
      <path d="m3 8.5 3.5 3.5L13 4.5" />
    </Icon>
  );
}

function MinusIcon(props: ComponentProps<"svg">) {
  return (
    <Icon {...props}>
      <path d="M3 8h10" />
    </Icon>
  );
}

function CloseIcon(props: ComponentProps<"svg">) {
  return (
    <Icon {...props}>
      <path d="m3.5 3.5 9 9m0-9-9 9" />
    </Icon>
  );
}

function AlertIcon(props: ComponentProps<"svg">) {
  return (
    <Icon {...props}>
      <path d="M8 2v7.5M8 12v2" />
    </Icon>
  );
}

function ChevronDownIcon(props: ComponentProps<"svg">) {
  return (
    <Icon {...props}>
      <path d="m4 6 4 4 4-4" />
    </Icon>
  );
}

function CalendarIcon(props: ComponentProps<"svg">) {
  return (
    <Icon {...props}>
      <path d="M2.5 3.5h11v10h-11zM2.5 7h11M5.5 1.5v3m5-3v3" />
    </Icon>
  );
}

/** The icons components use unless an IconProvider brings others. */
export const defaultIcons: IconSet = {
  check: CheckIcon,
  minus: MinusIcon,
  close: CloseIcon,
  alert: AlertIcon,
  chevronDown: ChevronDownIcon,
  calendar: CalendarIcon,
};
