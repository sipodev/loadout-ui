import { useSyncExternalStore } from "react";

// Nothing reports a change of the page's language, so it's read when a component renders.
const subscribe = () => () => {};
const pageLocale = () => document.documentElement.lang || navigator.language;

/** The given language, or the one the page says it is in. */
export function useLocale(locale: string | undefined): string {
  const fromPage = useSyncExternalStore(subscribe, pageLocale, () => "en");
  return locale ?? fromPage;
}
