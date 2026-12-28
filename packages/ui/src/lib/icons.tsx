import type { ComponentProps } from "react";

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

export function CheckIcon(props: ComponentProps<"svg">) {
  return (
    <Icon {...props}>
      <path d="m3 8.5 3.5 3.5L13 4.5" />
    </Icon>
  );
}

export function MinusIcon(props: ComponentProps<"svg">) {
  return (
    <Icon {...props}>
      <path d="M3 8h10" />
    </Icon>
  );
}

export function CloseIcon(props: ComponentProps<"svg">) {
  return (
    <Icon {...props}>
      <path d="m3.5 3.5 9 9m0-9-9 9" />
    </Icon>
  );
}

export function AlertIcon(props: ComponentProps<"svg">) {
  return (
    <Icon {...props}>
      <path d="M8 2v7.5M8 12v2" />
    </Icon>
  );
}

export function ChevronDownIcon(props: ComponentProps<"svg">) {
  return (
    <Icon {...props}>
      <path d="m4 6 4 4 4-4" />
    </Icon>
  );
}
