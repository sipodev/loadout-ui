import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { createTwoFilesPatch } from "diff";

import { encodeLoadout } from "../loadout/code";
import { defaultLoadout, fonts } from "../loadout/options";
import { type ThemeId, themes } from "../themes";
import { type Copy, compare } from "./copies";
import { filesToWrite, type Plan, planCopies, planLook, planNothing, readCode } from "./plan";
import { Problem } from "./problem";
import { type Project, readProject } from "./project";
import { findNames, nameOf, type Registry } from "./registry";
import { ask, bold, canAsk, confirm, dim, execWith, green, install, red } from "./screen";
import { readSettings, type Settings, settingsFile } from "./settings";

export interface Context {
  folder: string;
  registry: Registry;
  /** The version of this package. */
  version: string;
  yes: boolean;
  /** The main style sheet, if someone named one. */
  css?: string;
}

interface Found {
  project: Project;
  settings: Settings | undefined;
}

function look({ folder, css }: Context): Found {
  const settings = readSettings(folder);
  return { project: readProject(folder, css ?? settings?.css), settings };
}

function needSettings(context: Context): { project: Project; settings: Settings } {
  const { project, settings } = look(context);
  if (!settings) throw new Problem(`There is no ${settingsFile} here. Start with loadoutui init.`);
  return { project, settings };
}

/** The code of the theme someone picks. Basic if nobody can answer. */
export async function askTheme(yes: boolean): Promise<string> {
  const codeOf = (theme: ThemeId) => encodeLoadout(defaultLoadout(theme));
  if (yes || !canAsk()) return codeOf("basic");
  console.log(`\n${bold("Pick a theme")}`);
  for (const [index, { label }] of themes.entries()) console.log(`  ${index + 1}. ${label}`);
  const answer = await ask(
    `Number (1), or a code from ${dim("https://loadout-ui.web.app/customizer")}: `,
  );
  if (answer === undefined) throw new Problem("Nothing was changed.");
  const theme = themes[answer === "" ? 0 : Number(answer) - 1];
  if (theme) return codeOf(theme.id);
  readCode(answer);
  return answer;
}

function showLook(code: string) {
  const loadout = readCode(code);
  const theme = themes.find(({ id }) => id === loadout.theme);
  const palette =
    theme?.palettes.find(({ id }) => id === loadout.palette)?.label ?? `${loadout.color} colours`;
  const font = fonts[loadout.titleFont].name;
  console.log(
    `\n${bold(`Loadout ${code}`)}: ${theme?.label}, ${palette}, ${loadout.mode}, ${font}\n`,
  );
}

/** Lists the files, and a component's files as one line. */
function show(plan: Plan, { manager, folder }: Project) {
  const packages = [...plan.packages, ...plan.devPackages];
  if (packages.length > 0)
    console.log(`${bold("Install")} with ${manager}\n  ${packages.join("\n  ")}\n`);

  const lines = new Map<string, { path: string; reason: string; count: number }>();
  for (const { path, reason } of filesToWrite(plan, folder)) {
    const isComponent = path.startsWith(`${plan.settings.folders.ui}/`);
    const line = isComponent ? `${posix.dirname(path)}/` : path;
    const key = `${line} ${reason}`;
    lines.set(key, { path: line, reason, count: (lines.get(key)?.count ?? 0) + 1 });
  }
  const width = Math.max(0, ...[...lines.values()].map(({ path }) => path.length));
  if (lines.size > 0) console.log(bold("Write"));
  for (const { path, reason, count } of lines.values())
    console.log(
      `  ${path.padEnd(width)}  ${dim(count > 1 ? `${reason}, ${count} files` : reason)}`,
    );
  if (lines.size > 0) console.log();
}

/** Shows a plan, asks, and carries it out. Gives false if there was nothing to do or the answer is no. */
async function carryOut(plan: Plan, project: Project, { yes }: Context, done: string) {
  const files = filesToWrite(plan, project.folder);
  show(plan, project);
  if (!yes) {
    if (!canAsk())
      throw new Problem("Nothing was changed. To go ahead without a question, add --yes.");
    if (!(await confirm("Go ahead?", "yes"))) {
      console.log("Nothing was changed.");
      return false;
    }
  }
  install(project.manager, project.folder, plan.packages);
  install(project.manager, project.folder, plan.devPackages, true);
  write(project.folder, files);

  console.log(`\n${green(done)}`);
  for (const step of plan.next) console.log(`\n- ${step.replaceAll("\n", "\n  ")}`);
  return true;
}

export function write(folder: string, files: readonly { path: string; content: string }[]) {
  for (const { path, content } of files) {
    mkdirSync(dirname(join(folder, path)), { recursive: true });
    writeFileSync(join(folder, path), content);
  }
}

const isEmpty = (plan: Plan, { folder }: Project) =>
  plan.packages.length + plan.devPackages.length + filesToWrite(plan, folder).length === 0;

/** The components the project has. */
function addedNames({ registry }: Context, { files, folders }: Settings): string[] {
  const inUi = Object.keys(files).filter((path) => path.startsWith(`${folders.ui}/`));
  const names = inUi.map((path) => nameOf(path.replace(folders.ui, "components/ui")));
  const hooks = Object.keys(files)
    .filter((path) => path.startsWith(`${folders.hooks}/`))
    .map((path) => posix.basename(path, ".ts"));
  return registry.names.filter((name) => names.includes(name) || hooks.includes(name));
}

/** Gives the project a look. Without a code it starts with a theme as it comes. */
export async function init(context: Context, code: string | undefined) {
  const { settings } = look(context);
  if (settings && code === undefined) {
    console.log(
      `This project is ready. Equip a component with ${bold("loadoutui add button")}, or change the look with ${bold("loadoutui apply <code>")}.`,
    );
    return;
  }
  const chosen = code ?? (await askTheme(context.yes));
  const { manager } = look(context).project;
  if (await apply(context, chosen))
    console.log(
      `\nEquip your first component:\n\n  ${execWith(manager, "loadoutui add button")}\n`,
    );
}

export async function apply(context: Context, code: string | undefined): Promise<boolean> {
  const loadoutCode = code ?? "";
  if (code === undefined) readCode(code);
  const { project, settings } = look(context);
  const plan = planLook(project, settings, loadoutCode, context.version);

  // Components draw some icons, and another loadout can have another icon package.
  const hasIcons = settings !== undefined && addedNames(context, settings).includes("icon");
  const all = hasIcons ? planCopies(plan, project, context.registry, ["icon"]).plan : plan;

  showLook(loadoutCode);
  if (isEmpty(all, project)) {
    console.log("This project already has this loadout.");
    return false;
  }
  return carryOut(all, project, context, "The loadout is in your project.");
}

/** Copies components into the project, and sets it up first if it needs to. */
export async function add(
  context: Context,
  asked: readonly string[],
  { all, overwrite }: { all: boolean; overwrite: boolean },
) {
  const { registry, version, yes } = context;
  const names = all ? registry.names : findNames(registry, asked);
  if (names.length === 0)
    throw new Problem(
      "Name a component, such as loadoutui add button. See them with loadoutui list.",
    );

  const { project, settings } = look(context);
  if (!project.typescript)
    throw new Problem("The components are TypeScript, and this project has no tsconfig.json.");
  const start = settings
    ? planNothing(project, settings, version)
    : planLook(project, undefined, await askTheme(yes), version);
  const had = settings ? addedNames(context, settings) : [];
  const { plan, kept } = planCopies(start, project, registry, names, () => overwrite);

  if (!settings) showLook(plan.settings.code);
  const isReady = names.every((name) => had.includes(name));
  if (isEmpty(plan, project)) console.log(`You already have ${names.join(", ")}.`);
  else {
    const brought = addedNames(context, plan.settings).filter(
      (name) => !had.includes(name) && !names.includes(name),
    );
    if (brought.length > 0) console.log(`${names.join(", ")} also needs ${brought.join(", ")}.\n`);
    const done = isReady ? "Your components are up to date." : `Equipped ${names.join(", ")}.`;
    if (!(await carryOut(plan, project, context, done))) return;
  }
  showKept(kept);
}

function showKept(kept: readonly Copy[]) {
  if (kept.length === 0) return;
  console.log(
    `\nYou changed these, so they stay as they are. There is a newer version of each:\n  ${kept.map(({ path }) => path).join("\n  ")}\nSee what differs with ${bold("loadoutui diff")}.`,
  );
}

export function list({ folder, registry }: Context) {
  const settings = readSettings(folder);
  const had = new Set(
    settings ? addedNames({ folder, registry, version: "", yes: true }, settings) : [],
  );
  console.log();
  for (const name of registry.names)
    console.log(had.has(name) ? `  ${green("✓")} ${name} ${dim("equipped")}` : `    ${name}`);
  console.log(`\n${had.size} of ${registry.names.length} equipped.`);
}

/** The difference between what the project has and the newest one. */
function showDifference({ path, current = "", newest }: Copy) {
  const patch = createTwoFilesPatch(path, path, current, newest, "yours", "newest");
  for (const line of patch.split("\n").slice(1)) {
    if (line.startsWith("+")) console.log(green(line));
    else if (line.startsWith("-")) console.log(red(line));
    else console.log(line.startsWith("@@") ? dim(line) : line);
  }
}

export function diff(context: Context, asked: readonly string[]) {
  const { project, settings } = needSettings(context);
  const names = namesIn(context, settings, asked);
  const { icons } = readCode(settings.code);
  const different = compare(context.registry, project, settings, icons, names).filter(
    ({ state, name }) =>
      // Naming a component shows only its own files, and not the ones it shares.
      !["same", "new"].includes(state) &&
      (asked.length === 0 || name === undefined || names.includes(name)),
  );
  if (different.length === 0) console.log("No differences. You have the newest version.");
  for (const copy of different) showDifference(copy);
}

/** The components someone named, or all of the project's. */
function namesIn(context: Context, settings: Settings, asked: readonly string[]): string[] {
  const had = addedNames(context, settings);
  if (asked.length === 0) return had;
  const names = findNames(context.registry, asked);
  const missing = names.filter((name) => !had.includes(name));
  if (missing.length > 0)
    throw new Problem(
      `This project doesn't have ${missing.join(" or ")}. Equip it with loadoutui add ${missing.join(" ")}.`,
    );
  return names;
}

/** Brings the newest version of components. Asks about each file someone changed. */
export async function update(
  context: Context,
  asked: readonly string[],
  { overwrite }: { overwrite: boolean },
) {
  const { project, settings } = needSettings(context);
  const names = namesIn(context, settings, asked);
  const start = planNothing(project, settings, context.version);
  const first = planCopies(start, project, context.registry, names, () => overwrite);

  const replaced = new Set<string>();
  if (!context.yes && canAsk())
    for (const copy of first.kept) {
      showDifference(copy);
      if (await confirm(`Replace your ${copy.path}?`, "no")) replaced.add(copy.path);
    }
  const { plan, kept } = planCopies(
    start,
    project,
    context.registry,
    names,
    ({ path }) => overwrite || replaced.has(path),
  );
  if (isEmpty(plan, project)) console.log("You have the newest version of everything else.");
  else if (!(await carryOut(plan, project, context, "Your components are up to date."))) return;
  showKept(kept);
}
