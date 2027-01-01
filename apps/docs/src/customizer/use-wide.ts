import { useSyncExternalStore } from "react";

const wide = window.matchMedia("(min-width: 64rem)");

function subscribe(listener: () => void) {
  wide.addEventListener("change", listener);
  return () => wide.removeEventListener("change", listener);
}

/** Whether there is room for slots beside a stage, with lines between them. */
export const useWide = () => useSyncExternalStore(subscribe, () => wide.matches);
