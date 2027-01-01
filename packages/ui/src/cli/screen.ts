import { spawnSync } from "node:child_process";
import { createInterface } from "node:readline/promises";
import { styleText } from "node:util";

import { Problem } from "./problem";
import type { Manager } from "./project";

export const bold = (text: string) => styleText("bold", text);
export const dim = (text: string) => styleText("dim", text);
export const green = (text: string) => styleText("green", text);
export const red = (text: string) => styleText("red", text);

const words: Record<Manager, { add: string; run: string; exec: string }> = {
  npm: { add: "install", run: "npm run", exec: "npx" },
  pnpm: { add: "add", run: "pnpm", exec: "pnpm" },
  yarn: { add: "add", run: "yarn", exec: "yarn" },
  bun: { add: "add", run: "bun run", exec: "bunx" },
};

export const runWith = (manager: Manager, script: string) => `${words[manager].run} ${script}`;
export const execWith = (manager: Manager, command: string) => `${words[manager].exec} ${command}`;

/** What follows the package manager's name to add packages. */
export const installWords = (manager: Manager, packages: readonly string[]) => [
  words[manager].add,
  ...packages,
];

/** Runs the package manager, and tells whether it worked. */
export function runManager(manager: Manager, folder: string, args: readonly string[]): boolean {
  const options = { cwd: folder, stdio: "inherit" } as const;
  // On Windows the package managers are scripts, which only start from a shell. There, quotes keep
  // the ^ in a version.
  const { status } =
    process.platform === "win32"
      ? spawnSync([manager, ...args.map((arg) => `"${arg}"`)].join(" "), {
          ...options,
          shell: true,
        })
      : spawnSync(manager, args, options);
  return status === 0;
}

export function install(manager: Manager, folder: string, packages: readonly string[]): void {
  if (packages.length === 0) return;
  if (!runManager(manager, folder, installWords(manager, packages)))
    throw new Problem(`${manager} couldn't install the packages, so no files were changed.`);
}

/** Asks a question. Closing it, for example with Ctrl+C, gives nothing. */
export async function ask(question: string): Promise<string | undefined> {
  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  const closed = new Promise<undefined>((resolve) => {
    prompt.once("close", () => resolve(undefined));
  });
  const answer = await Promise.race([prompt.question(question), closed]);
  prompt.close();
  return answer?.trim();
}

export async function confirm(question: string, usual: "yes" | "no"): Promise<boolean> {
  const answer = await ask(`${question} ${usual === "yes" ? "(Y/n)" : "(y/N)"} `);
  if (answer === undefined) return false;
  return answer === "" ? usual === "yes" : /^(y|yes)$/i.test(answer);
}

export const canAsk = () => process.stdin.isTTY;
