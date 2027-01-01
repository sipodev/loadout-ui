import sizes from "./sizes.json";
import type { ReactElement, ReactNode } from "react";

/** Something people can change about the component on the stage. It gets a slot. */
export interface StageOption {
  id: string;
  label: string;
  side: "left" | "right";
  choices: readonly string[];
  /** The choice the component has when nobody sets it. The first one, unless this says another. */
  initial?: string;
  /** Advice for this option, shown in the tray. */
  hint?: string;
  /** Draws a choice in its slot. Without it, the slot shows the component itself with that choice. */
  draw?: (choice: string) => ReactNode;
}

/** The choice of every option, by the option's id. */
export type Choices<Options extends readonly StageOption[]> = {
  [Option in Options[number] as Option["id"]]: Option["choices"][number];
};

interface StageOf<Options extends readonly StageOption[]> {
  options: Options;
  /** The real component. `small` asks for one that is still readable in a slot. */
  render: (choices: Choices<Options>, small: boolean) => ReactElement;
  /** The code for exactly what `render` shows. Props with their default value stay out. */
  code: (choices: Choices<Options>, icons: IconPackage) => string;
  /** Why a choice doesn't go with the others, or nothing if it does. */
  conflict?: (choices: Choices<Options>) => string | undefined;
  /** How much larger than in a project it is on the stage. */
  zoom: number;
  /** What people can do with the keyboard. */
  keyboard: string;
  /** The names of the text colour and the colour behind it. */
  colors: (choices: Choices<Options>) => readonly [text: string, behind: string];
  /** The version it first came with. */
  since: string;
}

export type Stage = StageOf<readonly StageOption[]>;

/** Checks the choices a stage uses against its own options. */
export const defineStage = <const Options extends readonly StageOption[]>(
  stage: StageOf<Options>,
): Stage => stage as unknown as Stage;

type IconPackage = "lucide" | "pixelarticons" | "carbon";

/** What the packages call the icons on the stages, and where they are. */
const iconNames = {
  lucide: { save: "Save", mail: "Mail", trash: "Trash2" },
  pixelarticons: { save: "Save", mail: "Mail", trash: "Trash" },
  carbon: { save: "Save", mail: "Email", trash: "TrashCan" },
} as const;

type StageIcon = keyof (typeof iconNames)["lucide"];

export const iconTag = (icon: StageIcon, from: IconPackage) => `<${iconNames[from][icon]} />`;

export function iconImport(icon: StageIcon, from: IconPackage): string {
  const name = iconNames[from][icon];
  if (from === "pixelarticons") return `import { ${name} } from "pixelarticons/react/${name}.js";`;
  return `import { ${name} } from "${from === "lucide" ? "lucide-react" : "@carbon/icons-react"}";`;
}

// A little under 80, because most elements end up inside another one.
const width = 75;
type Part = string | false | undefined;
const present = (parts: readonly Part[]) =>
  parts.filter((part): part is string => typeof part === "string");
const indent = (text: string) => text.replaceAll(/^(?=.)/gm, "  ");

/** Writes an element the way Prettier does. Leaves out props and children that are false. */
export function tag(name: string, props: readonly Part[], ...children: Part[]): string {
  const inside = present(children);
  const given = present(props);
  const end = inside.length > 0 ? ">" : " />";
  const oneLine = [`<${name}`, ...given].join(" ") + end;
  const isLong = oneLine.length > width || oneLine.includes("\n");
  const open = isLong ? `<${name}\n${indent(given.join("\n"))}\n${end.trim()}` : oneLine;
  if (inside.length === 0) return open;

  const [only = ""] = inside;
  const short = `${open}${only}</${name}>`;
  const isText = inside.length === 1 && !only.startsWith("<");
  if (!isLong && isText && given.length < 2 && short.length <= width) return short;
  return `${open}\n${indent(inside.join("\n"))}\n</${name}>`;
}

/** The folder of each part that isn't named after it. */
const folders: Record<string, string> = {
  ButtonLink: "button",
  IconButton: "button",
  Tab: "tabs",
  Toaster: "toast",
  showToast: "toast",
};

/** The folder of a part: DialogTitle is in dialog, and DatePicker in date-picker. */
function folderOf(part: string): string {
  const words = part.replaceAll(/(?<=[a-z])(?=[A-Z])/g, "-").toLowerCase();
  const folder = folders[part] ?? Object.keys(sizes).find((id) => `${words}-`.startsWith(`${id}-`));
  if (folder === undefined) throw new Error(`${part} has no folder`);
  return folder;
}

/** Writes the imports of these parts, one for each component. Long ones get several lines. */
export function importOf(...names: Part[]): string {
  const parts = present(names).toSorted((a, b) => a.localeCompare(b));
  return [...new Set(parts.map(folderOf))]
    .toSorted((a, b) => a.localeCompare(b))
    .map((folder) => {
      const inFolder = parts.filter((name) => folderOf(name) === folder);
      const from = `from "@/components/ui/${folder}";`;
      const oneLine = `import { ${inFolder.join(", ")} } ${from}`;
      return oneLine.length <= 80
        ? oneLine
        : `import {\n${inFolder.map((name) => `  ${name},\n`).join("")}} ${from}`;
    })
    .join("\n");
}

/** Puts the imports above the rest, with an empty line between the parts. */
export function file(imports: readonly Part[], ...parts: Part[]): string {
  return [present(imports).join("\n"), ...present(parts)].join("\n\n");
}
