import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Teaches tailwind-merge the utilities from core.css. Without this it takes text-control-* for a
 * colour and drops the real text colour, and it can't tell that `shadow-lg` replaces
 * `shadow-control`.
 */
const twMerge = extendTailwindMerge<"focus-ring">({
  extend: {
    theme: {
      font: ["display", "body", "control"],
      radius: ["theme", "theme-sm", "theme-xs"],
      shadow: ["theme", "control", "pressed"],
    },
    classGroups: {
      "font-size": [
        { "text-control": ["xs", "sm", "base"] },
        { "text-display": ["sm", "md", "lg", "xl"] },
      ],
      "border-w": ["border-theme"],
      "border-w-t": ["border-t-theme"],
      "border-w-b": ["border-b-theme"],
      "focus-ring": ["focus-ring"],
    },
  },
});

/** Joins class names. When two set the same property, the later one wins. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
