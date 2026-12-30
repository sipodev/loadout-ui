import { useEffect, useRef } from "react";

/** Calls `onKey` for single keys, unless someone is typing or has a popup open. */
export function useShortcuts(onKey: (key: string) => void): void {
  const latest = useRef(onKey);
  useEffect(() => {
    latest.current = onKey;
  });

  useEffect(() => {
    function onKeyDown({ target, key, ctrlKey, metaKey, altKey }: KeyboardEvent) {
      if (ctrlKey || metaKey || altKey) return;
      const isTyping =
        target instanceof Element &&
        target.closest("input:not([type=radio]), textarea, [role=combobox]");
      if (isTyping || document.querySelector("[role=dialog], [role=menu], [role=listbox]")) return;
      latest.current(key.toLowerCase());
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
}
