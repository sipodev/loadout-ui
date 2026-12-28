const storageKey = "loadoutui-docs-recent";

/** The paths of the last pages this visitor opened, newest first. */
export function recentPages(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    return Array.isArray(saved) ? saved.filter((path) => typeof path === "string") : [];
  } catch {
    // Storage is turned off, or holds something else.
    return [];
  }
}

export function rememberPage(path: string): void {
  // One more than the search shows, because it leaves out the page that is open.
  const paths = [path, ...recentPages().filter((other) => other !== path)].slice(0, 4);
  try {
    localStorage.setItem(storageKey, JSON.stringify(paths));
  } catch {
    // Storage is turned off, so the search shows only its recommendations.
  }
}
