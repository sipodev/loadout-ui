import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { createInterface } from "node:readline/promises";
import { styleText } from "node:util";

import { fonts } from "../loadout/options";
import { themes } from "../themes";
import { makePlan, type Plan, readCode } from "./plan";
import { type Manager, Problem, type Project, readProject } from "./project";

const add: Record<Manager, { command: string; dev: string }> = {
  npm: { command: "install", dev: "--save-dev" },
  pnpm: { command: "add", dev: "--save-dev" },
  yarn: { command: "add", dev: "--dev" },
  bun: { command: "add", dev: "--dev" },
};

const bold = (text: string) => styleText("bold", text);
const dim = (text: string) => styleText("dim", text);

function install({ manager, folder }: Project, packages: readonly string[], dev = false) {
  if (packages.length === 0) return;
  const { command, dev: flag } = add[manager];
  const words = [command, ...(dev ? [flag] : []), ...packages];
  const options = { cwd: folder, stdio: "inherit" } as const;
  // On Windows the package managers are scripts, which only start from a shell.
  const { status } =
    process.platform === "win32"
      ? spawnSync([manager, ...words].join(" "), { ...options, shell: true })
      : spawnSync(manager, words, options);
  if (status !== 0)
    throw new Problem(`${manager} couldn't install the packages, so no files were changed.`);
}

function show({ packages, devPackages, files }: Plan, { manager }: Project) {
  const all = [...packages, ...devPackages];
  if (all.length > 0) console.log(`${bold("Install")} with ${manager}\n  ${all.join("\n  ")}\n`);
  if (files.length > 0) {
    const width = Math.max(...files.map(({ path }) => path.length));
    console.log(bold("Write"));
    for (const { path, reason } of files) console.log(`  ${path.padEnd(width)}  ${dim(reason)}`);
    console.log();
  }
}

async function confirm(): Promise<boolean> {
  if (!process.stdin.isTTY)
    throw new Problem("Nothing was changed. To go ahead without a question, add --yes.");
  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  // Closing the question, for example with Ctrl+C, means no.
  const closed = new Promise<string>((resolve) => prompt.once("close", () => resolve("no")));
  const answer = await Promise.race([prompt.question("Go ahead? (Y/n) "), closed]);
  prompt.close();
  return /^(y|yes)?$/i.test(answer.trim());
}

/** Sets a loadout up in the project in this folder. */
export async function apply(
  code: string | undefined,
  { folder, css, yes, version }: { folder: string; css?: string; yes: boolean; version: string },
) {
  const loadout = readCode(code);
  const project = readProject(folder, css);
  const plan = makePlan(project, loadout, code ?? "", version);

  const theme = themes.find(({ id }) => id === loadout.theme);
  const palette =
    theme?.palettes.find(({ id }) => id === loadout.palette)?.label ?? `${loadout.color} colours`;
  const font = fonts[loadout.titleFont].name;
  console.log(
    `\n${bold(`Loadout ${code}`)}: ${theme?.label}, ${palette}, ${loadout.mode}, ${font}\n`,
  );

  if (plan.packages.length + plan.devPackages.length + plan.files.length === 0) {
    console.log("This project already has this loadout.");
    return;
  }
  show(plan, project);
  if (!yes && !(await confirm())) {
    console.log("Nothing was changed.");
    return;
  }

  install(project, plan.packages);
  install(project, plan.devPackages, true);
  for (const { path, content } of plan.files) writeFileSync(join(folder, path), content);

  console.log(`\n${styleText("green", "The loadout is in your project.")} Next:\n`);
  for (const step of plan.next) console.log(`- ${step.replaceAll("\n", "\n  ")}\n`);
}
