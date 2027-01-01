import { useState } from "react";

/** A value the app controls with `value`, or that the component keeps itself. */
export function useControlled<Value>(
  value: Value | undefined,
  defaultValue: Value,
  onChange: ((value: Value) => void) | undefined,
): [Value, (value: Value) => void] {
  const [own, setOwn] = useState(defaultValue);
  const current = value === undefined ? own : value;
  return [
    current,
    (next) => {
      setOwn(next);
      if (next !== current) onChange?.(next);
    },
  ];
}
