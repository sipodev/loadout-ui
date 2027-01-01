import { ButtonLink } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link, Outlet, useLocation } from "react-router";

import { pages } from "../navigation";
import { SideMenu } from "./side-menu";

/** The guides and the component pages: the menu on the left, and the page beside it. */
export function Documentation() {
  return (
    <div className="mx-auto flex w-full max-w-[92rem] grow">
      <aside className="sticky top-(--header-height) h-[calc(100dvh-var(--header-height))] w-60 shrink-0 overflow-y-auto border-r border-border p-4 max-lg:hidden">
        <SideMenu />
      </aside>
      <main id="content" className="min-w-0 grow px-4 pt-6 pb-24 sm:px-6 lg:px-10 lg:pt-8">
        <Outlet />
        <Neighbours />
      </main>
    </div>
  );
}

/** Links to the pages before and after this one, in the order of the menu. */
function Neighbours() {
  const { pathname } = useLocation();
  const index = pages.findIndex(({ path }) => path === pathname);
  if (index === -1) return null;
  const previous = pages[index - 1];
  const next = pages[index + 1];

  return (
    <nav aria-label="Next pages" className="mt-16 flex max-w-5xl flex-wrap justify-between gap-3">
      {previous && (
        <ButtonLink variant="ghost" render={<Link to={previous.path} />}>
          <ChevronLeft aria-hidden="true" />
          {previous.title}
        </ButtonLink>
      )}
      {next && (
        <ButtonLink variant="ghost" className="ml-auto" render={<Link to={next.path} />}>
          {next.title}
          <ChevronRight aria-hidden="true" />
        </ButtonLink>
      )}
    </nav>
  );
}
