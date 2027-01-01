import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../../lib/utils";
import { headingFont } from "../../../lib/styles";

const sizes = {
  sm: "text-display-sm",
  md: "text-display-md",
  lg: "text-display-lg",
  xl: "text-display-xl",
} as const;

const sizeOfLevel = { 1: "xl", 2: "lg", 3: "md", 4: "sm", 5: "sm", 6: "sm" } as const;

export interface HeadingProps extends ComponentProps<"h1"> {
  /** Its place in the page's outline: 1 for the page title, 2 for a section, and so on. */
  level: 1 | 2 | 3 | 4 | 5 | 6;
  /** How large it looks. Follows the level unless you set it. */
  size?: keyof typeof sizes;
}

/** A heading in the theme's display font. */
export function Heading({
  level,
  size = sizeOfLevel[level],
  className,
  ...props
}: HeadingProps): ReactElement {
  const Tag = `h${level}` as const;
  return <Tag {...props} className={cn(sizes[size], headingFont, className)} />;
}
