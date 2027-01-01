import { existsSync, readFileSync } from "node:fs";
import { join, posix } from "node:path";

import { decodeLoadout } from "../loadout/code";
import { fonts, iconPackages, type Loadout } from "../loadout/options";
import { loadoutAttributes, loadoutStyleSheet } from "../loadout/style-sheet";
import { fontsOf } from "../loadout/variables";
import { importLoadout, setLook, styledTags } from "./edit";
import { iconsFile } from "./icons-file";
import { Problem, type Project, versionOf } from "./project";

interface FileChange {
  /** From the project's folder. */
  path: string;
  content: string;
  /** What happens to the file, for the person. */
  reason: string;
}

export interface Plan {
  /** Packages to add, and the ones only for development. */
  packages: string[];
  devPackages: string[];
  files: FileChange[];
  /** What the command leaves to the person. */
  next: string[];
}

export function readCode(code: string | undefined): Loadout {
  const customizer = "https://loadout-ui.web.app/customizer";
  if (code === undefined) throw new Problem(`Add a loadout code. You get one at ${customizer}`);
  const loadout = decodeLoadout(code);
  if (!loadout) throw new Problem(`${code} isn't a loadout code. Copy it again from ${customizer}`);
  return loadout;
}

const marker = (code: string) => `Loadout ${code}.`;

/** Works out every change, without making any. */
export function makePlan(project: Project, loadout: Loadout, code: string, version: string): Plan {
  const { folder, typescript, next, dependencies } = project;
  const read = (path: string) => readFileSync(join(folder, path), "utf8");
  const files: FileChange[] = [];

  const write = (path: string, content: string, reason: string) => {
    if (existsSync(join(folder, path))) {
      const now = read(path);
      if (now === content) return;
      if (!/Loadout \w{10}\./.test(now))
        throw new Problem(`${path} is your own file. Rename it, because this command writes one.`);
    }
    files.push({ path, content, reason });
  };
  const change = (path: string, content: string, reason: string) => {
    if (read(path) !== content) files.push({ path, content, reason });
  };

  const source = posix.dirname(project.css);
  write(
    posix.join(source, "loadout.css"),
    `/* ${marker(code)} The apply command replaces this file, so make changes somewhere else. */\n${loadoutStyleSheet(loadout)}`,
    "the colours, fonts, corners and text size",
  );
  const iconsPath = posix.join(source, `loadout.${typescript ? "tsx" : "jsx"}`);
  write(iconsPath, iconsFile(loadout.icons, { code, typescript, next }), "the icons");

  const css = read(project.css);
  change(
    project.css,
    importLoadout(css) ?? css,
    css.includes("loadoutui/") ? "imports loadout.css instead of loadoutui" : "imports loadout.css",
  );

  const attributes = loadoutAttributes(loadout);
  const html = project.html === undefined ? undefined : setLook(read(project.html), attributes);
  if (project.html !== undefined && html !== undefined)
    change(project.html, html, "the theme on the html element");

  const wrap = next
    ? `Put <Loadout> around {children} in ${project.html ?? "your layout"}`
    : "Put <Loadout> around your app";
  const todo = [
    `${wrap}, so the components get their icons:\nimport { Loadout } from "./loadout";`,
  ];
  if (html === undefined) {
    const look = Object.entries(attributes).map(([name, value]) => ` ${name}="${value}"`);
    todo.push(`Set the theme on your html element:\n<html${look.join("")}>`);
  }

  const tags = styledTags(css);
  if (tags.length > 0)
    todo.push(
      `${project.css} has its own styles for ${tags.join(", ")}, which win over the components.\nRemove them if something looks wrong.`,
    );

  const icons = iconPackages.find(({ id }) => id === loadout.icons)?.package ?? "lucide-react";
  const missing = [...fontsOf(loadout).map((id) => fonts[id].package), icons].filter(
    (name) => !dependencies.has(name),
  );
  const isCurrent = dependencies.has("loadoutui") && versionOf(folder, "loadoutui") === version;
  const carbonTypes = "@types/carbon__icons-react";
  return {
    packages: [...(isCurrent ? [] : [`loadoutui@${version}`]), ...missing],
    // Carbon is the only one of the packages that comes without its types.
    devPackages:
      typescript && loadout.icons === "carbon" && !dependencies.has(carbonTypes)
        ? [carbonTypes]
        : [],
    files,
    next: todo,
  };
}
