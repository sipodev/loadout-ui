import { existsSync, readFileSync } from "node:fs";
import { join, posix } from "node:path";

import { decodeLoadout } from "../loadout/code";
import { fonts, type Loadout } from "../loadout/options";
import { fontsOfThemes, loadoutAttributes, loadoutStyleSheet } from "../loadout/style-sheet";
import type { ThemeId } from "../themes";
import { type Copy, compare, packagesFor } from "./copies";
import { importLoadout, setLook, styledTags } from "./edit";
import { Problem } from "./problem";
import { type Project, versionOf } from "./project";
import type { Registry } from "./registry";
import { markOf, type Settings, settingsFile, writtenSettings } from "./settings";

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
  settings: Settings;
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

/** The settings of a project that has none yet. */
function newSettings({ css, source }: Project, code: string, themes: ThemeId[]): Settings {
  const inSource = (path: string) => posix.join(source, path);
  return {
    code,
    themes,
    css,
    folders: { ui: inSource("components/ui"), lib: inSource("lib"), hooks: inSource("hooks") },
    files: {},
  };
}

/** Works out every change that gives the project this look, without making any. */
export function planLook(
  project: Project,
  before: Settings | undefined,
  code: string,
  version: string,
  themes?: ThemeId[],
): Plan {
  const loadout = readCode(code);
  const { folder, dependencies } = project;
  const read = (path: string) => readFileSync(join(folder, path), "utf8");
  const files: FileChange[] = [];
  const change = (path: string, content: string, reason: string) => {
    if (read(path) !== content) files.push({ path, content, reason });
  };

  // An app with one theme swaps it. An app where visitors pick one keeps them all.
  const kept = before && before.themes.length > 1 ? before.themes : [];
  const shown = themes ?? [...new Set([...kept, loadout.theme])];
  const settings: Settings = {
    ...(before ?? newSettings(project, code, shown)),
    code,
    themes: shown,
    css: project.css,
  };

  const look = posix.join(posix.dirname(project.css), "loadout.css");
  const lookText = `/* ${marker(code)} The apply command replaces this file, so make changes somewhere else. */\n${loadoutStyleSheet(loadout, shown)}`;
  const lookNow = existsSync(join(folder, look)) ? read(look) : undefined;
  if (lookNow !== undefined && !/Loadout \w{10}\./.test(lookNow))
    throw new Problem(`${look} is your own file. Rename it, because this command writes one.`);
  if (lookNow !== lookText)
    files.push({
      path: look,
      content: lookText,
      reason: "the colours, fonts, corners and text size",
    });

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

  const next: string[] = [];
  if (html === undefined) {
    const given = Object.entries(attributes).map(([name, value]) => ` ${name}="${value}"`);
    next.push(`Set the theme on your html element:\n<html${given.join("")}>`);
  }
  const tags = styledTags(css);
  if (tags.length > 0)
    next.push(
      `${project.css} has its own styles for ${tags.join(", ")}, which win over the components.\nRemove them if something looks wrong.`,
    );
  // Version 0.7 and 0.8 gave components their icons with this file.
  for (const name of ["loadout.tsx", "loadout.jsx"]) {
    const path = posix.join(posix.dirname(project.css), name);
    if (existsSync(join(folder, path)) && /Loadout \w{10}\./.test(read(path)))
      next.push(
        `Delete ${path} and take <Loadout> out of your app. Components have their own icons.`,
      );
  }

  const missing = fontsOfThemes(loadout, shown)
    .map((id) => fonts[id].package)
    .filter((name) => !dependencies.has(name));
  return {
    packages: [...missingLibrary(project, version), ...missing],
    devPackages: [],
    files,
    settings,
    next,
  };
}

/** The styles must be as new as the components that use them. */
function missingLibrary({ folder, dependencies }: Project, version: string): string[] {
  const isCurrent = dependencies.has("loadoutui") && versionOf(folder, "loadoutui") === version;
  return isCurrent ? [] : [`loadoutui@${version}`];
}

/** A plan that changes nothing yet, for a project that has its look. */
export const planNothing = (project: Project, settings: Settings, version: string): Plan => ({
  packages: missingLibrary(project, version),
  devPackages: [],
  files: [],
  settings,
  next: [],
});

/** Adds the files of these components to a plan, and leaves alone what someone changed. */
export function planCopies(
  plan: Plan,
  project: Project,
  registry: Registry,
  names: readonly string[],
  /** Whether to replace a file that isn't the command's own work any more. */
  replaces: (copy: Copy) => boolean = () => false,
): { plan: Plan; copies: Copy[]; kept: Copy[] } {
  const { icons } = readCode(plan.settings.code);
  const copies = compare(registry, project, plan.settings, icons, names);

  const foreign = copies.find((copy) => copy.state === "foreign" && !replaces(copy));
  if (foreign)
    throw new Problem(
      `${foreign.path} is your own file. Rename it, or replace it with --overwrite.`,
    );

  const written = copies.filter((copy) =>
    ["own", "both"].includes(copy.state) ? replaces(copy) : copy.state !== "same",
  );
  const kept = copies.filter((copy) => copy.state === "both" && !written.includes(copy));
  const marks = [...written, ...copies.filter(({ state }) => state === "same")].map(
    ({ path, newest }) => [path, markOf(newest)] as const,
  );

  const packages = [...new Set([...plan.packages, ...packagesFor(copies, registry, project)])];
  const carbonTypes = "@types/carbon__icons-react";
  return {
    copies,
    kept,
    plan: {
      ...plan,
      packages,
      // Carbon is the only one of the packages that comes without its types.
      devPackages:
        packages.includes("@carbon/icons-react") && !project.dependencies.has(carbonTypes)
          ? [carbonTypes]
          : [],
      files: [
        ...plan.files,
        ...written.map(({ path, newest, state }) => ({
          path,
          content: newest,
          reason: state === "new" ? "new" : state === "older" ? "newer version" : "replaces yours",
        })),
      ],
      settings: {
        ...plan.settings,
        files: { ...plan.settings.files, ...Object.fromEntries(marks) },
      },
    },
  };
}

/** Every file to write, with the settings as the last one. */
export function filesToWrite({ files, settings }: Plan, folder: string): FileChange[] {
  const content = writtenSettings(settings);
  const file = join(folder, settingsFile);
  const isSame =
    existsSync(file) && readFileSync(file, "utf8").replaceAll("\r\n", "\n") === content;
  return isSame ? files : [...files, { path: settingsFile, content, reason: "the settings" }];
}
