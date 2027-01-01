#!/usr/bin/env node
import { parseArgs } from "node:util";

import { version } from "../package.json";
import { apply } from "./cli/apply";
import { Problem } from "./cli/project";

const help = `Loadout UI ${version}

Use: loadoutui apply <code>

Sets up a loadout in a React project with Tailwind CSS 4. Get a code from
https://loadout-ui.web.app/customizer

  --css <file>  Your main style sheet, if the command picks another one
  --yes, -y     Don't ask before changing anything
  --help, -h    Show this
  --version     Show the version`;

async function run() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      css: { type: "string" },
      yes: { type: "boolean", short: "y", default: false },
      help: { type: "boolean", short: "h", default: false },
      version: { type: "boolean", default: false },
    },
  });
  const [command, code] = positionals;
  if (values.version) console.log(version);
  else if (values.help || command === undefined) console.log(help);
  else if (command === "apply")
    await apply(code, {
      folder: process.cwd(),
      yes: values.yes,
      version,
      ...(values.css !== undefined && { css: values.css }),
    });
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
