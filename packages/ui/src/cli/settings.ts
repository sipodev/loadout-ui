import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { type ThemeId, themes } from "../themes";
import { Problem } from "./problem";

export const settingsFile = "loadout.json";

/** What loadout.json holds. Every path starts at the project's folder. */
export interface Settings {
  /** The loadout code of the project's look. */
  code: string;
  /** The themes the app can show. */
  themes: ThemeId[];
  /** The main style sheet. */
  css: string;
  folders: Folders;
  /** Each file the command added, with a mark of what it wrote, to see if someone changed it. */
  files: Record<string, string>;
}

export interface Folders {
  ui: string;
  lib: string;
  hooks: string;
}

/** A short mark of a file's text. Line endings don't count, because Git can change them. */
export const markOf = (text: string) =>
  createHash("sha256").update(text.replaceAll("\r\n", "\n")).digest("hex").slice(0, 12);

export function readSettings(folder: string): Settings | undefined {
  const file = join(folder, settingsFile);
  if (!existsSync(file)) return undefined;
  const wrong = new Problem(
    `${settingsFile} isn't right any more. Restore it from Git, or delete it and run npx loadoutui init.`,
  );
  let value: Partial<Settings>;
  try {
    value = JSON.parse(readFileSync(file, "utf8"));
  } catch {
    throw wrong;
  }
  const { code, themes: shown, css, folders, files } = value;
  const isRight =
    typeof code === "string" &&
    typeof css === "string" &&
    Array.isArray(shown) &&
    shown.length > 0 &&
    shown.every((id) => themes.some((theme) => theme.id === id)) &&
    [folders?.ui, folders?.lib, folders?.hooks].every((path) => typeof path === "string") &&
    typeof files === "object" &&
    files !== null;
  if (!isRight) throw wrong;
  return value as Settings;
}

export function writtenSettings({ files, ...rest }: Settings): string {
  const sorted = Object.fromEntries(Object.entries(files).toSorted(([a], [b]) => (a < b ? -1 : 1)));
  return `${JSON.stringify({ ...rest, files: sorted }, null, 2)}\n`;
}
