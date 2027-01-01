// Puts the files that `loadoutui add` copies into the package.
import { cp, readFile, rm, writeFile } from "node:fs/promises";

const from = new URL("../../components/", import.meta.url);
const to = new URL("../dist/registry/", import.meta.url);

await rm(to, { recursive: true, force: true });
await cp(new URL("src/", from), to, {
  recursive: true,
  filter: (path) => !path.includes(".test."),
});
const { dependencies } = JSON.parse(await readFile(new URL("package.json", from), "utf8"));
await writeFile(new URL("package.json", to), `${JSON.stringify({ dependencies }, null, 2)}\n`);
