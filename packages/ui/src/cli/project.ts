import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";

import { hasTailwind } from "./edit";
import { Problem } from "./problem";

const lockFiles = {
  "pnpm-lock.yaml": "pnpm",
  "yarn.lock": "yarn",
  "bun.lock": "bun",
  "bun.lockb": "bun",
  "package-lock.json": "npm",
} as const;

export type Manager = (typeof lockFiles)[keyof typeof lockFiles];

export interface Project {
  folder: string;
  manager: Manager;
  typescript: boolean;
  next: boolean;
  /** Where the code is, "src" or the project's own folder. */
  source: string;
  /** The short way to import the project's files, such as "@/" for src. */
  alias: { name: string; folder: string } | undefined;
  /** The names in package.json's dependencies. */
  dependencies: ReadonlySet<string>;
  /** The main style sheet, from the project's folder. */
  css: string;
  /** The file with the html element, if it's in one of the usual places. */
  html: string | undefined;
}

const htmlFiles = [
  ...["app/layout", "src/app/layout", "pages/_document", "src/pages/_document"].flatMap((name) =>
    ["tsx", "jsx", "js"].map((extension) => `${name}.${extension}`),
  ),
  "index.html",
];

const skipped = new Set(["node_modules", "dist", "build", "out", "coverage", "public"]);

/** Every style sheet of the project, the ones closest to its folder first. */
function styleSheets(folder: string): string[] {
  const found: string[] = [];
  const queue = [folder];
  for (let current = queue.shift(); current !== undefined; current = queue.shift()) {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      if (entry.name.startsWith(".") || skipped.has(entry.name)) continue;
      const path = join(current, entry.name);
      if (entry.isDirectory()) queue.push(path);
      else if (entry.name.endsWith(".css")) found.push(path);
    }
  }
  return found;
}

/** Looks in this folder and the ones above it, because a workspace has one lock file at the top. */
function managerOf(folder: string): Manager {
  for (let current = folder; ; current = dirname(current)) {
    for (const [file, manager] of Object.entries(lockFiles))
      if (existsSync(join(current, file))) return manager;
    if (dirname(current) === current) break;
  }
  const runBy = /^(pnpm|yarn|bun)\//.exec(process.env["npm_config_user_agent"] ?? "")?.[1];
  return (runBy as Manager | undefined) ?? "npm";
}

/** The first number of an installed package's version, or of the range that asks for it. */
function majorOf(folder: string, name: string, range: string): number {
  const installed = versionOf(folder, name) ?? range;
  return Number(/\d+/.exec(installed)?.[0] ?? Number.NaN);
}

/** The version in the nearest node_modules. */
export function versionOf(folder: string, name: string): string | undefined {
  for (let current = folder; ; current = dirname(current)) {
    const file = join(current, "node_modules", name, "package.json");
    if (existsSync(file)) return JSON.parse(readFileSync(file, "utf8")).version;
    if (dirname(current) === current) return undefined;
  }
}

/** Reads the alias for every file from tsconfig.json, which can have comments. */
function aliasOf(folder: string): Project["alias"] {
  for (const file of ["tsconfig.json", "tsconfig.app.json"]) {
    const path = join(folder, file);
    if (!existsSync(path)) continue;
    const match = /"([@~]\/)\*"\s*:\s*\[\s*"(?:\.\/)?([^"]*)\*"/.exec(readFileSync(path, "utf8"));
    if (match) return { name: match[1] ?? "", folder: (match[2] ?? "").replace(/\/$/, "") };
  }
  return undefined;
}

/** Finds out what the command has to work with, or says what is missing. */
export function readProject(folder: string, chosenCss?: string): Project {
  const file = join(folder, "package.json");
  if (!existsSync(file))
    throw new Problem("There is no package.json here. Run this in the folder of your app.");
  const { dependencies, devDependencies, peerDependencies } = JSON.parse(
    readFileSync(file, "utf8"),
  );
  const all: Record<string, string> = { ...peerDependencies, ...devDependencies, ...dependencies };

  const needs = (name: string, label: string, major: number, help: string) => {
    const range = all[name];
    if (range === undefined) throw new Problem(`This project doesn't have ${label}. ${help}`);
    if (majorOf(folder, name, range) < major)
      throw new Problem(`Loadout UI needs ${label} ${major}, and this project has an older one.`);
  };
  needs("react", "React", 19, "Run this in the folder of a React app.");
  needs(
    "tailwindcss",
    "Tailwind CSS",
    4,
    "Add it first: https://tailwindcss.com/docs/installation",
  );

  const fromFolder = (path: string) => relative(folder, path).split(sep).join("/");
  if (chosenCss !== undefined && !existsSync(join(folder, chosenCss)))
    throw new Problem(`There is no file ${chosenCss}.`);
  const sheets = chosenCss === undefined ? styleSheets(folder) : [join(folder, chosenCss)];
  const css = sheets.find((path) => hasTailwind(readFileSync(path, "utf8")));
  if (css === undefined)
    throw new Problem(
      chosenCss === undefined
        ? 'No CSS file has @import "tailwindcss". Add it to your main one, and import that in your app.'
        : `${chosenCss} doesn't have @import "tailwindcss".`,
    );

  return {
    folder,
    manager: managerOf(folder),
    typescript: existsSync(join(folder, "tsconfig.json")),
    next: all["next"] !== undefined,
    source: existsSync(join(folder, "src")) ? "src" : "",
    alias: aliasOf(folder),
    dependencies: new Set(Object.keys(all)),
    css: fromFolder(css),
    html: htmlFiles.find((path) => existsSync(join(folder, path))),
  };
}
