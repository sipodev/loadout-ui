/** Changes to files that belong to the project. Each gives undefined when it finds no place. */

const tailwindImport = /^[ \t]*@import\s+(?:url\(\s*)?["']tailwindcss["'][^;\n]*;?[ \t]*$/m;
const libraryImport =
  /^[ \t]*@import\s+["']loadoutui\/(?:styles|core|themes\/\w+|fonts\/\w+)\.css["'][^;\n]*;?[ \t]*\r?\n?/gm;
const loadoutImport = /^[ \t]*@import\s+["']\.\/loadout\.css["']/m;

export const hasTailwind = (css: string) => tailwindImport.test(css);

/** Imports loadout.css right after Tailwind, in place of the library's own style sheets. */
export function importLoadout(css: string): string | undefined {
  if (!hasTailwind(css)) return undefined;
  const rest = css.replaceAll(libraryImport, "");
  if (loadoutImport.test(rest)) return rest;
  const newLine = css.includes("\r\n") ? "\r\n" : "\n";
  return rest.replace(tailwindImport, (line) => `${line}${newLine}@import "./loadout.css";`);
}

/** The headings and controls a style sheet styles by their tag, which wins over the components. */
export function styledTags(css: string): string[] {
  const rules = css
    .replaceAll(/\/\*[\s\S]*?\*\//g, "")
    .matchAll(/^[ \t]*((?:h[1-6]|button|input|textarea|label)\b[^{};]*)\{/gm);
  const tags = [...rules].flatMap(
    ([, selectors = ""]) => selectors.match(/^\w+|(?<=,\s*)\w+/g) ?? [],
  );
  return [...new Set(tags)];
}

/** Where the html element's opening tag starts and ends, in HTML or JSX. */
function findHtmlTag(source: string): [start: number, end: number] | undefined {
  const start = source.search(/<html(?=[\s>])/i);
  if (start < 0) return undefined;
  let braces = 0;
  let quote = "";
  for (let index = start; index < source.length; index++) {
    const character = source.charAt(index);
    if (quote) {
      if (character === quote) quote = "";
    } else if (`"'\``.includes(character)) quote = character;
    else if (character === "{") braces++;
    else if (character === "}") braces--;
    else if (character === ">" && braces === 0) return [start, index + 1];
  }
  return undefined;
}

/** Sets the look on the html element, in place of the look it has. */
export function setLook(source: string, attributes: Record<string, string>): string | undefined {
  const place = findHtmlTag(source);
  if (!place) return undefined;
  const [start, end] = place;
  const tag = source
    .slice(start, end)
    .replaceAll(/\s+data-(?:theme|palette|mode)(?:=(?:"[^"]*"|'[^']*'|\{[^}]*\}|[^\s>]+))?/g, "");
  const look = Object.entries(attributes).map(([name, value]) => ` ${name}="${value}"`);
  return (
    source.slice(0, start) +
    tag.replace(/^<html/i, (name) => name + look.join("")) +
    source.slice(end)
  );
}
