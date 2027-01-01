import { headingId } from "../components/prose";
import { type DocsPage, pages, sections } from "../navigation";

export interface Result {
  /** Where it goes. No two results share one. */
  to: string;
  title: string;
  description: string;
  /** The page's group in the navigation. */
  group: string;
}

export interface ResultGroup {
  label: string;
  items: Result[];
}

const recommended = [
  "/docs",
  "/docs/theming",
  "/components/button",
  "/components/dialog",
  "/components/form",
  "/components/select",
];

const groupOf = (page: DocsPage) =>
  sections.find((section) => section.pages.includes(page))?.title ?? "";

const pageResult = (page: DocsPage): Result => ({
  to: page.path,
  title: page.title,
  description: page.description,
  group: groupOf(page),
});

const resultsFor = (paths: readonly string[]) =>
  paths.flatMap((path) => pages.filter((page) => page.path === path).map(pageResult));

/** What to show before anyone types: recently viewed pages, if there are any, and recommendations. */
export function suggestions(recent: readonly string[], current: string): ResultGroup[] {
  const viewed = resultsFor(recent.filter((path) => path !== current).slice(0, 3));
  const viewedPaths = new Set(viewed.map(({ to }) => to));
  return [
    { label: "Recently viewed", items: viewed },
    {
      label: "Recommended",
      items: resultsFor(recommended.filter((path) => !viewedPaths.has(path))),
    },
  ].filter(({ items }) => items.length > 0);
}

const words = (text: string) => text.toLowerCase().match(/[a-z0-9]+/g) ?? [];

/** Whether every word of the query starts a word of the text. */
const matches = (query: readonly string[], text: string) => {
  const textWords = words(text);
  return query.every((word) => textWords.some((other) => other.startsWith(word)));
};

/** Pages and headings that match, best first. */
export function find(query: string): Result[] {
  const search = words(query);
  if (search.length === 0) return [];

  const found: { rank: number; result: Result }[] = [];
  for (const page of pages) {
    const inTitle = matches(search, page.title);
    if (inTitle) {
      const exact = words(page.title).join(" ") === search.join(" ");
      found.push({ rank: exact ? 0 : 1, result: pageResult(page) });
    } else if (matches(search, `${page.title} ${page.keywords}`)) {
      found.push({ rank: 2, result: pageResult(page) });
    } else if (matches(search, `${page.title} ${page.description}`)) {
      found.push({ rank: 4, result: pageResult(page) });
    }

    for (const heading of page.headings) {
      // The page's name may be part of the query, as in "button loading", but isn't enough alone.
      if (!inTitle && matches(search, `${page.title} ${heading}`)) {
        found.push({
          rank: 3,
          result: {
            to: `${page.path}#${headingId(heading)}`,
            title: heading,
            description: `On the ${page.title} page`,
            group: groupOf(page),
          },
        });
      }
    }
  }
  return found
    .toSorted((a, b) => a.rank - b.rank)
    .slice(0, 10)
    .map(({ result }) => result);
}
