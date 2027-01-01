import { useState } from "react";
import { clsx } from "clsx";
import { Heading } from "@/components/ui/heading";
import { Link } from "react-router";

import { frame } from "../customizer/gear-item";
import { componentPages, sections } from "../navigation";
import { Preview } from "./previews";

const groups = sections
  .map(({ title, pages }) => ({
    title,
    pages: pages.filter((page) => componentPages.includes(page)),
  }))
  .filter(({ pages }) => pages.length > 0);

const box = "size-24 sm:size-28";

/** Every component as an item in a slot. The inspector says what the one under the pointer does. */
export function Armory() {
  // Focus wins, because scrolling to a focused slot can slide another one under a resting pointer.
  const [hovered, setHovered] = useState<string>();
  const [focused, setFocused] = useState<string>();
  const path = focused ?? hovered;
  const inspected = componentPages.find((page) => page.path === path);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-10">
      <div className="flex min-w-0 flex-col gap-8">
        {groups.map(({ title, pages }) => (
          <section key={title} aria-label={title} className="flex flex-col gap-3">
            <Heading level={3} size="sm">
              {title}
            </Heading>
            <ul className="flex flex-wrap gap-x-3 gap-y-4">
              {pages.map((page) => {
                const on = page === inspected;
                return (
                  <li
                    key={page.path}
                    onPointerEnter={() => setHovered(page.path)}
                    onPointerLeave={() => setHovered(undefined)}
                    className="relative flex w-24 flex-col items-center gap-1.5 text-center text-sm sm:w-28"
                  >
                    <span
                      aria-hidden="true"
                      className={frame(
                        on,
                        clsx(
                          box,
                          "relative overflow-hidden motion-safe:transition-transform",
                          on && "-translate-y-1",
                        ),
                      )}
                    >
                      <Preview path={page.path} />
                    </span>
                    {/* Covers the picture, instead of having buttons and boxes inside a link. */}
                    <Link
                      to={page.path}
                      aria-description={page.description}
                      onFocus={() => setFocused(page.path)}
                      onBlur={() => setFocused(undefined)}
                      className="rounded-theme-sm px-1 focus-ring after:absolute after:inset-0"
                    >
                      {page.shortTitle ?? page.title}
                    </Link>
                  </li>
                );
              })}
              {Array.from({ length: title === "Forms" ? 3 : 1 }, (_, index) => (
                <li
                  key={index}
                  aria-hidden="true"
                  className={`${box} rounded-theme border-theme border-dashed border-border opacity-50`}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
      {/* Screen readers get the description from the link itself. Touch has nothing to point with. */}
      <aside
        aria-hidden="true"
        className="sticky top-[calc(var(--header-height)+1.5rem)] flex min-h-44 flex-col gap-2 self-start rounded-theme border-theme border-border bg-surface p-4 text-surface-foreground max-lg:hidden"
      >
        <p className="font-display text-display-sm font-(weight:--ui-display-weight)">
          {inspected?.title ?? "Inspector"}
        </p>
        <p className="text-sm">
          {inspected?.description ??
            "Point at a component, or move to it with Tab, to see what it does."}
        </p>
        {inspected && (
          <p className="mt-auto text-sm text-muted-foreground">Click to open its page.</p>
        )}
      </aside>
    </div>
  );
}
