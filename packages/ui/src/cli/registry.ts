import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, posix } from "node:path";

import { Problem } from "./problem";

/**
 * The files people can add, as they are in packages/components/src. Paths start there, such as
 * components/ui/button/button.tsx.
 */
export interface Registry {
  /** Everything `add` takes: each component, and the hook for a theme picker. */
  names: string[];
  files: ReadonlyMap<string, string>;
  /** The npm packages the files import, with their versions. */
  versions: Readonly<Record<string, string>>;
}

const uiFolder = "components/ui/";
const publicHooks = ["use-look"];

export const iconsPath = `${uiFolder}icon/icons.tsx`;

export function readRegistry(folder: string, packageFile: string): Registry {
  const files = new Map<string, string>();
  const read = (path: string) => {
    for (const entry of readdirSync(join(folder, path), { withFileTypes: true })) {
      const inside = posix.join(path, entry.name);
      if (entry.isDirectory()) read(inside);
      else if (/\.tsx?$/.test(entry.name) && !entry.name.includes(".test."))
        files.set(inside, readFileSync(join(folder, inside), "utf8").replaceAll("\r\n", "\n"));
    }
  };
  for (const part of ["components", "hooks", "lib"]) if (existsSync(join(folder, part))) read(part);
  const components = [...files.keys()].flatMap((path) => nameOf(path) ?? []);
  return {
    names: [...new Set([...components, ...publicHooks])].toSorted(),
    files,
    versions: JSON.parse(readFileSync(packageFile, "utf8")).dependencies,
  };
}

/** The component a file belongs to. */
export const nameOf = (path: string) =>
  path.startsWith(uiFolder) ? path.slice(uiFolder.length).split("/")[0] : undefined;

/** Accepts DatePicker for date-picker too. */
const toName = (text: string) => text.replaceAll(/(?<=[a-z])(?=[A-Z])/g, "-").toLowerCase();

export function findNames({ names }: Registry, asked: readonly string[]): string[] {
  const found = asked.map(toName);
  const unknown = found.filter((name) => !names.includes(name));
  if (unknown.length > 0)
    throw new Problem(
      `There is no component ${unknown.join(" or ")}. npx loadoutui list shows what there is.`,
    );
  return [...new Set(found)];
}

const importPattern = /(\bfrom |\bimport )"([^"]+)"/g;

/** The files of these components, and every file those import. */
export function filesOf({ files }: Registry, names: readonly string[]): string[] {
  const found = new Set<string>();
  const add = (path: string) => {
    if (found.has(path)) return;
    found.add(path);
    for (const [, , target = ""] of (files.get(path) ?? "").matchAll(importPattern))
      if (target.startsWith(".")) add(resolveImport(files, path, target));
  };
  for (const name of names) {
    if (publicHooks.includes(name)) add(`hooks/${name}.ts`);
    for (const path of files.keys()) if (nameOf(path) === name) add(path);
  }
  // A component that only needs one file of another one still gets all of it.
  for (const path of found) {
    const name = nameOf(path);
    for (const other of files.keys()) if (name && nameOf(other) === name) add(other);
  }
  return [...found].toSorted();
}

function resolveImport(files: Registry["files"], from: string, target: string): string {
  const path = posix.join(posix.dirname(from), target);
  const match = [`${path}.ts`, `${path}.tsx`, `${path}/index.ts`].find((file) => files.has(file));
  if (match === undefined) throw new Error(`${from} imports ${target}, which doesn't exist`);
  return match;
}

/** Changes every import of another file to what `write` gives for the file it points to. */
export function changeImports(
  { files }: Registry,
  path: string,
  text: string,
  write: (target: string) => string,
): string {
  return text.replaceAll(importPattern, (all, start: string, target: string) =>
    target.startsWith("../") ? `${start}"${write(resolveImport(files, path, target))}"` : all,
  );
}

/** The npm packages a file imports. */
export function packagesIn(text: string): string[] {
  return [...text.matchAll(importPattern)]
    .map(([, , target = ""]) => target)
    .filter((target) => !target.startsWith(".") && !/^[@~]\//.test(target))
    .map((target) =>
      target
        .split("/")
        .slice(0, target.startsWith("@") ? 2 : 1)
        .join("/"),
    );
}
