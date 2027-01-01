import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { encodeLoadout } from "../loadout/code";
import { defaultLoadout, iconPackages, type Loadout } from "../loadout/options";
import { importLoadout, setLook, styledTags } from "./edit";
import { iconsFile } from "./icons-file";
import { makePlan, readCode } from "./plan";
import { readProject } from "./project";

let folder: string;

beforeEach(() => {
  folder = mkdtempSync(join(tmpdir(), "loadout-"));
});
afterEach(() => rmSync(folder, { recursive: true }));

function add(files: Record<string, string>) {
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(folder, path)), { recursive: true });
    writeFileSync(join(folder, path), content);
  }
}

const read = (path: string) => readFileSync(join(folder, path), "utf8");
const packageJson = (dependencies: Record<string, string>) =>
  JSON.stringify({ dependencies: { react: "^19.0.0", tailwindcss: "^4.0.0", ...dependencies } });

const vite = {
  "package.json": packageJson({}),
  "tsconfig.json": "{}",
  "pnpm-lock.yaml": "",
  "index.html": '<!doctype html>\n<html lang="en">\n  <body></body>\n</html>\n',
  "src/index.css": '@import "tailwindcss";\n\na { color: red; }\n',
  "node_modules/other/style.css": '@import "tailwindcss";',
};

const plan = (loadout: Loadout) =>
  makePlan(readProject(folder), loadout, encodeLoadout(loadout), "0.7.0");

function apply(loadout: Loadout) {
  const result = plan(loadout);
  for (const { path, content } of result.files) writeFileSync(join(folder, path), content);
  return result;
}

describe("in a Vite project", () => {
  it("adds the packages, writes two files and changes two", () => {
    add(vite);
    const { packages, devPackages, files } = apply(defaultLoadout("basic"));
    expect(readProject(folder).manager).toBe("pnpm");
    expect(packages).toEqual(["loadoutui@0.7.0", "@fontsource/figtree", "lucide-react"]);
    expect(devPackages).toEqual([]);
    expect(files.map(({ path }) => path)).toEqual([
      "src/loadout.css",
      "src/loadout.tsx",
      "src/index.css",
      "index.html",
    ]);
    expect(read("src/index.css")).toBe(
      '@import "tailwindcss";\n@import "./loadout.css";\n\na { color: red; }\n',
    );
    expect(read("index.html")).toContain(
      '<html data-theme="basic" data-palette="blue" data-mode="light" lang="en">',
    );
    expect(read("src/loadout.css")).toContain('@import "loadoutui/themes/basic.css";');
    expect(read("src/loadout.tsx")).not.toContain("use client");
  });

  it("does nothing the second time, and replaces only its own work for another code", () => {
    add(vite);
    apply(defaultLoadout("basic"));
    expect(plan(defaultLoadout("basic")).files).toEqual([]);

    const css = read("src/index.css");
    const { files, devPackages } = apply({
      ...defaultLoadout("terminal"),
      palette: "custom",
      color: "#c2410c",
    });
    expect(files.map(({ path }) => path)).toEqual([
      "src/loadout.css",
      "src/loadout.tsx",
      "index.html",
    ]);
    expect(read("src/index.css")).toBe(css);
    expect(read("index.html")).toContain('<html data-theme="terminal" data-mode="dark" lang="en">');
    expect(devPackages).toEqual(["@types/carbon__icons-react"]);
  });

  it("leaves out packages the project has", () => {
    add({
      ...vite,
      "package.json": packageJson({ loadoutui: "0.7.0", "lucide-react": "^1.0.0" }),
      "node_modules/loadoutui/package.json": '{ "version": "0.7.0" }',
    });
    expect(plan(defaultLoadout("basic")).packages).toEqual(["@fontsource/figtree"]);
    add({ "node_modules/loadoutui/package.json": '{ "version": "0.6.0" }' });
    expect(plan(defaultLoadout("basic")).packages).toContain("loadoutui@0.7.0");
  });

  it("doesn't overwrite a file it didn't write", () => {
    add({ ...vite, "src/loadout.tsx": "export const mine = true;" });
    expect(() => plan(defaultLoadout("basic"))).toThrow("src/loadout.tsx is your own file");
  });
});

it("sets up a Next.js project, where the icons need client code", () => {
  add({
    "package.json": packageJson({ next: "^16.0.0" }),
    "app/globals.css": '@import "tailwindcss";\n',
    "app/layout.js":
      "export default ({ children }) => (\n  <html\n    lang=\"en\"\n    className={`${a > b ? '}' : c}`}\n  >\n  </html>\n);",
  });
  const { files, next } = apply(defaultLoadout("retro"));
  expect(files.map(({ path }) => path)).toEqual([
    "app/loadout.css",
    "app/loadout.jsx",
    "app/globals.css",
    "app/layout.js",
  ]);
  expect(read("app/loadout.jsx")).toMatch(/^"use client";/);
  expect(read("app/loadout.jsx")).not.toContain("ReactNode");
  expect(read("app/layout.js")).toContain(
    '<html data-theme="retro" data-palette="console" data-mode="dark"\n    lang="en"',
  );
  expect(next[0]).toContain("{children} in app/layout.js");
});

it("shows the html element's attributes when it can't find the file", () => {
  const { "index.html": _, ...rest } = vite;
  add(rest);
  expect(plan(defaultLoadout("basic")).next.join("\n")).toContain('<html data-theme="basic"');
});

it.each([
  ["no package.json", {}, "no package.json"],
  ["no React", { "package.json": "{}" }, "doesn't have React"],
  ["an old React", { "package.json": packageJson({ react: "^18.2.0" }) }, "needs React 19"],
  [
    "an old Tailwind",
    { "package.json": packageJson({ tailwindcss: "~3.4.0" }) },
    "needs Tailwind CSS 4",
  ],
  ["no style sheet", { "package.json": packageJson({}) }, "No CSS file"],
])("explains what to do with %s", (_, files: Record<string, string>, message) => {
  add(files);
  expect(() => readProject(folder)).toThrow(message);
});

it("explains a missing or wrong code", () => {
  expect(() => readCode(undefined)).toThrow("Add a loadout code");
  expect(() => readCode("1234567890")).toThrow("isn't a loadout code");
});

it("uses the style sheet someone names", () => {
  add({ ...vite, "src/admin/admin.css": "@import 'tailwindcss' source('..');\r\n" });
  expect(readProject(folder).css).toBe("src/index.css");
  expect(readProject(folder, "src/admin/admin.css").css).toBe("src/admin/admin.css");
  expect(() => readProject(folder, "src/none.css")).toThrow("no file src/none.css");
});

it("replaces the library's own style sheets, and keeps the line endings", () => {
  const css =
    '@import "tailwindcss";\r\n@import "loadoutui/styles.css";\r\n@import "loadoutui/fonts/basic.css";\r\nbody {}\r\n';
  expect(importLoadout(css)).toBe(
    '@import "tailwindcss";\r\n@import "./loadout.css";\r\nbody {}\r\n',
  );
  expect(importLoadout("body {}")).toBeUndefined();
});

it("replaces a look in JSX", () => {
  expect(
    setLook('<html lang="en" data-theme={theme} data-mode="dark">', { "data-theme": "a" }),
  ).toBe('<html data-theme="a" lang="en">');
  expect(setLook("<main></main>", {})).toBeUndefined();
});

it("finds tags with their own styles", () => {
  const css =
    "/* button { } */\nh1,\nh2 { color: red }\n  button:hover { }\n.input { }\n.card h3 { }";
  expect(styledTags(css)).toEqual(["h1", "h2", "button"]);
});

it.each(iconPackages)("imports icons that $label has", async ({ id }) => {
  const file = iconsFile(id, { code: "abc", typescript: true, next: false });
  const names = [...file.matchAll(/^ {2}\w+: (\w+),$/gm)].map(([, name]) => name);
  expect(names).toHaveLength(6);
  for (const name of names)
    expect(file).toMatch(new RegExp(`import \\{[^}]*\\b${name}\\b[^}]*\\}`));
});
