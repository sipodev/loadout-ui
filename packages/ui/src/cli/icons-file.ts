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

/** The file with the icons that components draw themselves, from the loadout's icon package. */
export function iconsFile(icons: IconPackageId): string {
  const entries = Object.entries(names[icons]).map(([name, icon]) => `  ${name}: ${icon},\n`);
  return `${importsOf(icons)}

import type { IconSet } from "./icon-set";

/** The icons components draw themselves. Change any of them here. */
export const defaultIcons: IconSet = {
${entries.join("")}};
`;
}
