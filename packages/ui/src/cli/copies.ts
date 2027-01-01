import { existsSync, readFileSync } from "node:fs";
import { join, posix } from "node:path";

import type { IconPackageId } from "../loadout/options";
import { iconsFile } from "./icons-file";
import type { Project } from "./project";
import { changeImports, filesOf, iconsPath, nameOf, packagesIn, type Registry } from "./registry";
import { markOf, type Settings } from "./settings";

/**
 * How a file in the project compares to the newest one:
 * - `new`: the project doesn't have it
 * - `same`: nothing to do
 * - `older`: nobody changed it since the command wrote it, and there is a newer one
 * - `own`: someone changed it, and the one the command wrote is still the newest
 * - `both`: someone changed it, and there is a newer one
 * - `foreign`: the command didn't write it
 */
export type CopyState = "new" | "same" | "older" | "own" | "both" | "foreign";

export interface Copy {
  /** The component it belongs to. Shared code has none. */
  name: string | undefined;
  /** From the project's folder. */
  path: string;
  /** What the project has now. */
  current: string | undefined;
  /** The newest one, as it would be in this project. */
  newest: string;
  state: CopyState;
}

/** Compares the files of these components with the project. */
export function compare(
  registry: Registry,
  project: Project,
  { folders, files: written }: Settings,
  icons: IconPackageId,
  names: readonly string[],
): Copy[] {
  const { folder, alias, next } = project;
  const read = (path: string) =>
    existsSync(join(folder, path))
      ? readFileSync(join(folder, path), "utf8").replaceAll("\r\n", "\n")
      : undefined;

  const source = (path: string) =>
    path === iconsPath ? iconsFile(icons) : (registry.files.get(path) ?? "");

  const usualPlace = (path: string) =>
    path
      .replace(/^components\/ui\//, `${folders.ui}/`)
      .replace(/^lib\//, `${folders.lib}/`)
      .replace(/^hooks\//, `${folders.hooks}/`);

  /** Where a file goes. Shared code makes way for the project's own file with the same name. */
  const placeOf = (path: string) => {
    const usual = usualPlace(path);
    if (nameOf(path) !== undefined || written[usual] !== undefined) return usual;
    const current = read(usual);
    if (current === undefined || current === finish(path, source(path))) return usual;
    return posix.join(posix.dirname(usual), `loadout-${posix.basename(usual)}`);
  };

  const finish = (path: string, text: string) => {
    const here = posix.dirname(usualPlace(path));
    const imports = changeImports(registry, path, text, (target) => {
      const place = placeOf(target).replace(/(\/index)?\.tsx?$/, "");
      if (alias && (alias.folder === "" || place.startsWith(`${alias.folder}/`)))
        return alias.name + place.slice(alias.folder === "" ? 0 : alias.folder.length + 1);
      return posix.relative(here, place);
    });
    const isClient = path.endsWith(".tsx") || path.startsWith("hooks/");
    return next && isClient ? `"use client";\n\n${imports}` : imports;
  };

  return filesOf(registry, names).map((path) => {
    const place = placeOf(path);
    const newest = finish(path, source(path));
    const current = read(place);
    return {
      name: nameOf(path),
      path: place,
      current,
      newest,
      state: stateOf(current, newest, written[place]),
    };
  });
}

function stateOf(
  current: string | undefined,
  newest: string,
  written: string | undefined,
): CopyState {
  if (current === undefined) return "new";
  if (current === newest) return "same";
  if (written === undefined) return "foreign";
  if (written === markOf(current)) return "older";
  return written === markOf(newest) ? "own" : "both";
}

/** The npm packages these files need and the project doesn't have, with their versions. */
export function packagesFor(
  copies: readonly Copy[],
  { versions }: Registry,
  { dependencies }: Project,
): string[] {
  return [...new Set(copies.flatMap(({ newest }) => packagesIn(newest)))]
    .filter((name) => name !== "loadoutui" && !dependencies.has(name))
    .map((name) => (versions[name] === undefined ? name : `${name}@${versions[name]}`))
    .toSorted();
}
