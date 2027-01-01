import type { IconSet } from "../../../components/src/components/ui/icon/icon-set";
import type { IconPackageId } from "../loadout/options";

/** What each package calls the icons that components draw themselves. */
const names: Record<IconPackageId, Record<keyof IconSet, string>> = {
  lucide: {
    check: "Check",
    minus: "Minus",
    close: "X",
    alert: "TriangleAlert",
    chevronDown: "ChevronDown",
    calendar: "Calendar",
  },
  pixelarticons: {
    check: "Check",
    minus: "Minus",
    close: "Close",
    alert: "WarningDiamond",
    chevronDown: "ChevronDown",
    calendar: "Calendar",
  },
  carbon: {
    check: "Checkmark",
    minus: "Subtract",
    close: "Close",
    alert: "WarningAlt",
    chevronDown: "ChevronDown",
    calendar: "Calendar",
  },
};

function importsOf(icons: IconPackageId): string {
  const all = Object.values(names[icons]).toSorted((a, b) => a.localeCompare(b));
  // One file each, because the package's main file has more than a thousand icons.
  if (icons === "pixelarticons")
    return all
      .map((name) => `import { ${name} } from "pixelarticons/react/${name}.js";`)
      .join("\n");
  const from = icons === "lucide" ? "lucide-react" : "@carbon/icons-react";
  return `import { ${all.join(", ")} } from "${from}";`;
}

/** A component that gives the library's components the loadout's icons. */
export function iconsFile(
  icons: IconPackageId,
  { code, typescript, next }: { code: string; typescript: boolean; next: boolean },
): string {
  const entries = Object.entries(names[icons]).map(([name, icon]) => `  ${name}: ${icon},\n`);
  return `${next ? '"use client";\n\n' : ""}// Loadout ${code}. The apply command replaces this file, so make changes somewhere else.
${typescript ? 'import type { ReactNode } from "react";\n' : ""}import { IconProvider } from "loadoutui";
${importsOf(icons)}

const icons = {
${entries.join("")}};

/** Gives the components their icons. Put it around your app. */
export function Loadout({ children }${typescript ? ": { children: ReactNode }" : ""}) {
  return <IconProvider icons={icons}>{children}</IconProvider>;
}
`;
}
