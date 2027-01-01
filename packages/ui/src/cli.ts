#!/usr/bin/env node
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

import { version } from "../package.json";
import { add, apply, type Context, diff, init, list, update } from "./cli/commands";
import { Problem } from "./cli/problem";
import { readRegistry } from "./cli/registry";

const help = `Loadout UI ${version}

Equip a React project with Loadout UI. Components become files in your project, so you can change them.

  init [code]         Set up the look, in a React project with Tailwind CSS 4
  add <components>    Copy components into your project, such as: add button card
  list                Show every component, and the ones you have
  diff [components]   Show how yours differ from the newest version
  update [components] Get the newest version. It asks before it replaces what you changed
  apply <code>        Change the look

Get a code at https://loadout-ui.web.app/customizer

  --all         With add: every component
  --overwrite   With add and update: replace files you changed
  --css <file>  Your main style sheet, if the command picks another one
  --yes, -y     Don't ask before changing anything
  --help, -h    Show this
  --version     Show the version`;

async function run() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      all: { type: "boolean", default: false },
      overwrite: { type: "boolean", default: false },
      css: { type: "string" },
      yes: { type: "boolean", short: "y", default: false },
      help: { type: "boolean", short: "h", default: false },
      version: { type: "boolean", default: false },
    },
  });
  const [command, ...names] = positionals;
  const { all, overwrite } = values;
  if (values.version) return console.log(version);
  if (values.help || command === undefined) return console.log(help);

  // The build puts the components beside this file.
  const registry = fileURLToPath(new URL("./registry", import.meta.url));
  const context: Context = {
    folder: process.cwd(),
    registry: readRegistry(registry, `${registry}/package.json`),
    version,
    yes: values.yes,
    ...(values.css !== undefined && { css: values.css }),
  };
  if (command === "init") await init(context, names[0]);
  else if (command === "add") await add(context, names, { all, overwrite });
  else if (command === "list") list(context);
  else if (command === "diff") diff(context, names);
  else if (command === "update") await update(context, names, { overwrite });
  else if (command === "apply") await apply(context, names[0]);
  else throw new Problem(`There is no command ${command}. Try loadoutui --help.`);
}

try {
  await run();
} catch (error) {
  const isMistake =
    error instanceof Problem ||
    (error instanceof TypeError &&
      "code" in error &&
      String(error.code).startsWith("ERR_PARSE_ARGS"));
  if (!isMistake) throw error;
  console.error(`\n${error.message}\n`);
  process.exitCode = 1;
}
