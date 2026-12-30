import { useEffect, useRef } from "react";

import { type Scope, wear } from "./scope";

/**
 * Popups render at the end of the body, where they look like the page. This gives the ones opened
 * from the rig or the example blocks the same scope as the element they came from.
 */
export function usePopupScope(scope: Scope): void {
  const latest = useRef(scope);
  useEffect(() => {
    latest.current = scope;
  }, [scope]);

  useEffect(() => {
    let inCanvas = false;
    const track = ({ target }: Event) => {
      if (!(target instanceof Element)) return;
      // Something in a popup, such as a menu's item, belongs where the popup does.
      inCanvas = target.closest("[data-canvas]") !== null;
    };
    const observer = new MutationObserver((changes) => {
      for (const node of changes.flatMap(({ addedNodes }) => [...addedNodes])) {
        if (!inCanvas || !(node instanceof HTMLElement)) continue;
        node.dataset.canvas = "";
        wear(node, latest.current);
      }
    });
    observer.observe(document.body, { childList: true });
    const events = ["pointerdown", "pointerover", "focusin", "keydown"];
    for (const event of events) document.addEventListener(event, track, true);
    return () => {
      observer.disconnect();
      for (const event of events) document.removeEventListener(event, track, true);
    };
  }, []);
}
