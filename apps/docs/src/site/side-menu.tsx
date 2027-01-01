import { NavLink } from "react-router";

import { sections } from "../navigation";

const link =
  "flex min-h-8 items-center rounded-theme-sm px-2 py-1 text-sm focus-ring hover:bg-muted aria-[current=page]:bg-muted aria-[current=page]:font-medium aria-[current=page]:shadow-[inset_3px_0_0_var(--ui-foreground)]";

/** The guides, and every component by group. */
export function SideMenu() {
  return (
    <nav aria-label="Pages" className="flex flex-col gap-5">
      {sections.map(({ title, pages }) => (
        <div key={title}>
          <p className="mb-1 px-2 text-sm font-semibold">{title}</p>
          <ul className="flex flex-col gap-0.5">
            {pages.map(({ path, title: name, shortTitle = name }) => (
              <li key={path}>
                <NavLink to={path} end className={link}>
                  {shortTitle}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
