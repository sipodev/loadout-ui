import { createContext, type ReactElement, type ReactNode, use, useMemo } from "react";

import { defaultIcons } from "../../lib/default-icons";
import type { IconSet } from "../../lib/icon-set";

const IconContext = createContext(defaultIcons);

export interface IconProviderProps {
  /** Your icon package's icons, or your own. What you leave out stays the same. */
  icons: Partial<IconSet>;
  children: ReactNode;
}

/** Changes the icons that components draw themselves. Put it around your app. */
export function IconProvider({ icons, children }: IconProviderProps): ReactElement {
  const outer = use(IconContext);
  const all = useMemo(() => ({ ...outer, ...icons }), [outer, icons]);
  return <IconContext value={all}>{children}</IconContext>;
}

/** One of the icons that components draw themselves, from the active set. */
export function Icon({ name, className }: { name: keyof IconSet; className: string }) {
  const Shape = use(IconContext)[name];
  return <Shape aria-hidden="true" className={className} />;
}
