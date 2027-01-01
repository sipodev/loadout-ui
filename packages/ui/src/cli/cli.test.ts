import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { encodeLoadout } from "../loadout/code";
import { defaultLoadout, iconPackages, type Loadout } from "../loadout/options";
import { importLoadout, setLook, styledTags } from "./edit";
import { starterNames, writeStarter } from "./create";
import { iconsFile } from "./icons-file";
import { filesToWrite, type Plan, planCopies, planLook, planNothing, readCode } from "./plan";
import { readProject } from "./project";
import { filesOf, packagesIn, readRegistry } from "./registry";
import { readSettings, type Settings } from "./settings";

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
  planLook(readProject(folder), readSettings(folder), encodeLoadout(loadout), "0.9.0");

function write(result: Plan) {
  for (const { path, content } of filesToWrite(result, folder)) add({ [path]: content });
}

function apply(loadout: Loadout) {
  const result = plan(loadout);
  write(result);
  return result;
}

describe("in a Vite project", () => {
  it("adds the packages, writes the look and changes two files", () => {
    add(vite);
    const { packages, files } = apply(defaultLoadout("basic"));
    expect(readProject(folder).manager).toBe("pnpm");
    expect(packages).toEqual(["loadoutui@0.9.0", "@fontsource/figtree"]);
    expect(files.map(({ path }) => path)).toEqual([
      "src/loadout.css",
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
    expect(readSettings(folder)).toEqual({
      code: encodeLoadout(defaultLoadout("basic")),
      themes: ["basic"],
      css: "src/index.css",
      folders: { ui: "src/components/ui", lib: "src/lib", hooks: "src/hooks" },
      files: {},
    });
  });

  it("does nothing the second time, and replaces only its own work for another code", () => {
    add(vite);
    apply(defaultLoadout("basic"));
    expect(plan(defaultLoadout("basic")).files).toEqual([]);

    const css = read("src/index.css");
    const { files } = apply({
      ...defaultLoadout("terminal"),
      palette: "custom",
      color: "#c2410c",
    });
    expect(files.map(({ path }) => path)).toEqual(["src/loadout.css", "index.html"]);
    expect(read("src/index.css")).toBe(css);
    expect(read("index.html")).toContain('<html data-theme="terminal" data-mode="dark" lang="en">');
    expect(readSettings(folder)?.themes).toEqual(["terminal"]);
  });

  it("leaves out packages the project has", () => {
    add({
      ...vite,
      "package.json": packageJson({ loadoutui: "0.9.0" }),
      "node_modules/loadoutui/package.json": '{ "version": "0.9.0" }',
    });
    expect(plan(defaultLoadout("basic")).packages).toEqual(["@fontsource/figtree"]);
    add({ "node_modules/loadoutui/package.json": '{ "version": "0.8.0" }' });
    expect(plan(defaultLoadout("basic")).packages).toContain("loadoutui@0.9.0");
  });

  it("doesn't overwrite a file it didn't write", () => {
    add({ ...vite, "src/loadout.css": "a { color: red; }" });
    expect(() => plan(defaultLoadout("basic"))).toThrow("src/loadout.css is your own file");
  });

  it("keeps every theme when visitors can pick one", () => {
    add(vite);
    const code = encodeLoadout(defaultLoadout("basic"));
    write(planLook(readProject(folder), undefined, code, "0.9.0", ["basic", "retro"]));
    const { packages } = apply(defaultLoadout("retro"));
    expect(packages).toContain("@fontsource/figtree");
    expect(read("src/loadout.css")).toContain("loadoutui/themes/basic.css");
    expect(read("src/loadout.css")).toContain("loadoutui/themes/retro.css");
  });

  it("says to take out the wrapper that version 0.8 wrote", () => {
    add({ ...vite, "src/loadout.tsx": "// Loadout curgSRryea. The apply command" });
    expect(plan(defaultLoadout("basic")).next.join()).toContain("Delete src/loadout.tsx");
  });
});

it("sets up a Next.js project", () => {
  add({
    "package.json": packageJson({ next: "^16.0.0" }),
    "app/globals.css": '@import "tailwindcss";\n',
    "app/layout.js":
      "export default ({ children }) => (\n  <html\n    lang=\"en\"\n    className={`${a > b ? '}' : c}`}\n  >\n  </html>\n);",
  });
  const { files } = apply(defaultLoadout("retro"));
  expect(files.map(({ path }) => path)).toEqual([
    "app/loadout.css",
    "app/globals.css",
    "app/layout.js",
  ]);
  expect(read("app/layout.js")).toContain(
    '<html data-theme="retro" data-palette="console" data-mode="dark"\n    lang="en"',
  );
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
  const file = iconsFile(id);
  const names = [...file.matchAll(/^ {2}\w+: (\w+),$/gm)].map(([, name]) => name);
  expect(names).toHaveLength(6);
  for (const name of names)
    expect(file).toMatch(new RegExp(`import \\{[^}]*\\b${name}\\b[^}]*\\}`));
});

const components = fileURLToPath(new URL("../../../components/", import.meta.url));
const registry = readRegistry(join(components, "src"), join(components, "package.json"));

describe("the components", () => {
  it("leaves out tests, and lists the hook for theme pickers", () => {
    expect([...registry.files.keys()].filter((path) => path.includes("test"))).toEqual([]);
    expect(registry.names).toContain("date-picker");
    expect(registry.names).toContain("use-look");
    expect(registry.names).not.toContain("use-controlled");
  });

  it.each(registry.names)("has all that %s needs", (name) => {
    for (const path of filesOf(registry, [name]))
      for (const needed of packagesIn(registry.files.get(path) ?? ""))
        expect({ ...registry.versions }, path).toHaveProperty([needed]);
  });

  it("ships no file that nothing uses", () => {
    expect(filesOf(registry, registry.names)).toEqual([...registry.files.keys()].toSorted());
  });
});

const paths = ({ files }: Plan) => files.map(({ path }) => path);

describe("adding components", () => {
  /** Adds them to a project with the basic look, or to the project as it is now. */
  function equip(
    names: string[],
    { from = registry, overwrite = false }: { from?: typeof registry; overwrite?: boolean } = {},
  ) {
    if (!readSettings(folder)) apply(defaultLoadout("basic"));
    const project = readProject(folder);
    const start = planNothing(project, readSettings(folder) as Settings, "0.9.0");
    const result = planCopies(start, project, from, names, () => overwrite);
    write(result.plan);
    return { ...result.plan, kept: result.kept.map(({ path }) => path) };
  }
  /** The components as a later version could have them. */
  const newer = {
    ...registry,
    files: new Map([...registry.files].map(([path, text]) => [path, `${text}// Newer\n`])),
  };
  const button = "src/components/ui/button/button.tsx";

  it("copies a component with the code and packages it needs", () => {
    add(vite);
    const result = equip(["button"]);
    expect(paths(result)).toEqual([
      button,
      "src/components/ui/button/index.ts",
      "src/lib/styles.ts",
      "src/lib/utils.ts",
    ]);
    expect(result.packages).toContain(`@base-ui/react@${registry.versions["@base-ui/react"]}`);
    expect(result.packages).not.toContain("lucide-react");
    expect(read(button)).toBe(registry.files.get("components/ui/button/button.tsx"));
  });

  it("brings other components, and the icons of the loadout", () => {
    add(vite);
    const result = equip(["select"]);
    expect(paths(result)).toContain("src/components/ui/icon/icon.tsx");
    expect(result.packages).toContain("lucide-react");
    expect(read("src/components/ui/icon/icons.tsx")).toContain('from "lucide-react"');
  });

  it("does nothing the second time", () => {
    add(vite);
    equip(["date-picker"]);
    expect(paths(equip(["date-picker", "button"]))).toEqual([]);
  });

  it("uses the project's alias, which can have comments around it", () => {
    add({
      ...vite,
      "tsconfig.app.json": '{ /* Paths */ "compilerOptions": { "paths": { "@/*": ["./src/*"] } } }',
    });
    equip(["date-picker"]);
    const text = read("src/components/ui/date-picker/date-picker.tsx");
    expect(text).toContain('from "@/lib/utils"');
    expect(text).toContain('from "@/components/ui/button"');
    expect(text).not.toContain('from "../');
  });

  it("marks client code in Next.js, also without a src folder", () => {
    add({
      "package.json": packageJson({ next: "^16.0.0" }),
      "tsconfig.json": '{ "compilerOptions": { "paths": { "@/*": ["./*"] } } }',
      "app/globals.css": '@import "tailwindcss";\n',
    });
    equip(["use-look", "button"]);
    expect(read("components/ui/button/button.tsx")).toMatch(/^"use client";\n\nimport/);
    expect(read("components/ui/button/button.tsx")).toContain('from "@/lib/utils"');
    expect(read("hooks/use-look.ts")).toMatch(/^"use client";/);
    expect(read("lib/utils.ts")).not.toContain("use client");
  });

  it("leaves the project's own shared code alone", () => {
    add({ ...vite, "src/lib/utils.ts": "export const mine = true;\n" });
    equip(["button"]);
    expect(read("src/lib/utils.ts")).toBe("export const mine = true;\n");
    expect(read("src/lib/loadout-utils.ts")).toContain("export function cn");
    expect(read(button)).toContain('from "../../../lib/loadout-utils"');
    expect(paths(equip(["button"]))).toEqual([]);
  });

  it("doesn't replace someone's own component, unless they say so", () => {
    add({ ...vite, [button]: "export const Button = 1;\n" });
    expect(() => equip(["button"])).toThrow(`${button} is your own file`);
    equip(["button"], { overwrite: true });
    expect(read(button)).toContain("BaseButton");
  });

  it("updates what nobody changed, whatever its line endings, and keeps what someone did", () => {
    add(vite);
    equip(["button", "badge"]);
    add({
      [button]: `${read(button)}// Mine\n`,
      "src/lib/utils.ts": read("src/lib/utils.ts").replaceAll("\n", "\r\n"),
    });
    expect(equip(["button"]).kept).toEqual([]);

    const { kept } = equip(["button", "badge"], { from: newer });
    expect(kept).toEqual([button]);
    expect(read(button)).toMatch(/\/\/ Mine\n$/);
    expect(read("src/components/ui/badge/badge.tsx")).toMatch(/\/\/ Newer\n$/);
    expect(read("src/lib/utils.ts")).toMatch(/\/\/ Newer\n$/);
    // It still knows about the change the next time.
    expect(equip(["button"], { from: newer }).kept).toEqual([button]);
  });
});

it("explains a broken settings file", () => {
  add({ ...vite, "loadout.json": "{" });
  expect(() => readSettings(folder)).toThrow("isn't right any more");
  add({ "loadout.json": '{ "code": "a" }' });
  expect(() => readSettings(folder)).toThrow("isn't right any more");
});

describe("a new project", () => {
  const template = fileURLToPath(new URL("../../template/", import.meta.url));
  const start = (path: string, loadout: Loadout) =>
    writeStarter(
      join(folder, path),
      { template, registry, version: "0.9.0" },
      encodeLoadout(loadout),
    );

  it("has the starter components, every theme and its own name", () => {
    const { plan: made } = start("My Shop", defaultLoadout("retro"));
    expect(JSON.parse(read("My Shop/package.json")).name).toBe("my-shop");
    expect(read("My Shop/.gitignore")).toContain("node_modules");
    expect(read("My Shop/index.html")).toContain('data-theme="retro"');
    expect(read("My Shop/src/loadout.css")).toContain("loadoutui/themes/terminal.css");
    expect(read("My Shop/src/components/ui/button/button.tsx")).toContain('"@/lib/utils"');
    expect(made.packages).toContain("pixelarticons");
    expect(made.packages).toContain("loadoutui@0.9.0");
  });

  it("has every component its pages use", () => {
    start("app", defaultLoadout("basic"));
    const files = Object.keys(readSettings(join(folder, "app"))?.files ?? {});
    for (const name of starterNames.filter((id) => id !== "use-look"))
      expect(files).toContain(`src/components/ui/${name}/index.ts`);
  });

  it("gives a colour of someone's own in light and dark", () => {
    start("app", { ...defaultLoadout("basic"), palette: "custom", color: "#c2410c" });
    const css = read("app/src/loadout.css");
    for (const mode of ["light", "dark"])
      expect(css).toContain(
        `:root[data-theme="basic"][data-mode="${mode}"]:not([data-palette]) {\n  --ui-`,
      );
  });
});
