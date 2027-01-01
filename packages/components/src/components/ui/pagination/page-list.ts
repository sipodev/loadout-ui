/** A gap is named after the side it's on, which makes a stable key. */
export type PageEntry = number | "start-gap" | "end-gap";

const range = (from: number, to: number) =>
  Array.from({ length: Math.max(0, to - from + 1) }, (_, index) => from + index);

/**
 * The pages to show: the first, the last, and the ones around the current page. There are always
 * equally many entries, so the buttons stay in place while someone moves through the pages.
 */
export function pageList(page: number, pageCount: number, siblings: number): PageEntry[] {
  // The first, the last, the current page, its siblings on both sides and two gaps.
  const length = siblings * 2 + 5;
  if (pageCount <= length) return range(1, pageCount);

  const nearEdge = siblings * 2 + 3;
  if (page <= siblings + 3) return [...range(1, nearEdge), "end-gap", pageCount];
  if (page >= pageCount - siblings - 2)
    return [1, "start-gap", ...range(pageCount - nearEdge + 1, pageCount)];
  return [1, "start-gap", ...range(page - siblings, page + siblings), "end-gap", pageCount];
}
