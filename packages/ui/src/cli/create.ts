import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";

import { themes } from "../themes";
import { askTheme, write } from "./commands";
import { filesToWrite, type Plan, planCopies, planLook, readCode } from "./plan";
import { Problem } from "./problem";
import { type Project, readProject } from "./project";
import type { Registry } from "./registry";
import { bold, execWith, green, installWords, runManager, runWith } from "./screen";

/** The components every new project starts with. */
export const starterNames = [
  "button",
  "card",
  "checkbox",
  "dialog",
  "field",
  "form",
  "heading",
  "input",
  "item",
  "menu",
  "radio-group",
  "select",
  "table",
  "textarea",
  "use-look",
];

/** Copies the template. npm leaves .gitignore out of packages, so there it has another name. */
function copyTemplate(template: string, folder: string, name: string) {
  for (const entry of readdirSync(template, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const from = join(entry.parentPath, entry.name);
    const to = join(folder, relative(template, from)).replace(/_gitignore$/, ".gitignore");
    mkdirSync(dirname(to), { recursive: true });
    if (relative(template, from) === "package.json")
      writeFileSync(to, readFileSync(from, "utf8").replace('"my-app"', JSON.stringify(name)));
    else copyFileSync(from, to);
  }
}

/** What npm accepts as a name, from the folder's name. */
const packageName = (folder: string) =>
  basename(folder)
    .toLowerCase()
    .replaceAll(/[^a-z0-9._-]+/g, "-")
    .replace(/^[._-]+/, "") || "my-app";

/** Writes a new project, and gives what is left to install. */
export function writeStarter(
  folder: string,
  { template, registry, version }: { template: string; registry: Registry; version: string },
  code: string,
): { project: Project; plan: Plan } {
  copyTemplate(template, folder, packageName(folder));
  const project = readProject(folder);
  const allThemes = themes.map(({ id }) => id);
  const look = planLook(project, undefined, code, version, allThemes);
  const { plan } = planCopies(look, project, registry, starterNames);
  write(folder, filesToWrite(plan, folder));
  return { project, plan };
}

/** Starts a new project in a new or empty folder. */
export async function create(
  target: string | undefined,
  source: { template: string; registry: Registry; version: string },
  {
    from,
    loadout,
    yes,
    installs,
  }: { from: string; loadout: string | undefined; yes: boolean; installs: boolean },
) {
  if (target === undefined)
    throw new Problem("Name the folder of your new app, such as npx loadoutui create my-app.");
  const folder = resolve(from, target);
  if (existsSync(folder) && readdirSync(folder).some((name) => name !== ".git"))
    throw new Problem(`${target} already has files in it. Pick a new folder.`);

  const code = loadout ?? (await askTheme(yes));
  readCode(code);
  const { project, plan } = writeStarter(folder, source, code);
  const { manager } = project;
  console.log(`\n${green(`Your app is in ${target}.`)}\n`);

  const words = installWords(manager, plan.packages);
  const isInstalled = installs && runManager(manager, folder, words);
  if (installs && !isInstalled)
    console.error(`\n${manager} couldn't install the packages. Run it again in the folder:`);

  const steps = [
    ...(folder === from ? [] : [/\s/.test(target) ? `cd "${target}"` : `cd ${target}`]),
    ...(isInstalled ? [] : [[manager, ...words].join(" ")]),
    runWith(manager, "dev"),
  ];
  console.log(`\n${bold("Next")}\n\n  ${steps.join("\n  ")}\n`);
  console.log(`Equip more with ${bold(execWith(manager, "loadoutui add date-picker"))}.\n`);
}
