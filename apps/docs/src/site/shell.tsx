import { type CSSProperties, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Button,
  ButtonLink,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  IconProvider,
  Toaster,
} from "loadoutui";
import { Link, NavLink, Outlet, useLocation } from "react-router";

import "../customizer/fonts";
import { IconPackageContext, iconSets } from "../customizer/icons";
import { Lamp } from "../customizer/lamp";
import { LoadoutTabs } from "../customizer/loadout-tabs";
import { useShortcuts } from "../customizer/use-shortcuts";
import { pages } from "../navigation";
import { rememberPage } from "../search/recent-pages";
import { Search } from "../search/search";
import { LoadoutsProvider, useLoadouts } from "./loadouts";
import { Logo } from "./logo";
import { SideMenu } from "./side-menu";

const areas = [
  { to: "/docs", label: "Docs" },
  { to: "/components", label: "Components" },
  { to: "/customizer", label: "Customizer" },
];

/** The frame around the home page and the documentation, which wears the active loadout. */
export function Shell() {
  return (
    <LoadoutsProvider>
      <Frame />
    </LoadoutsProvider>
  );
}

function Frame() {
  const { state, dispatch, loadout } = useLoadouts();
  const location = useLocation();
  const { pathname } = location;
  // Following a link closes the menu, because the location is then another one.
  const [menuOpenAt, setMenuOpenAt] = useState<typeof location>();
  const header = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState(56);

  useEffect(() => {
    const page = pages.find(({ path }) => path === pathname);
    document.title = page ? `${page.title} | Loadout UI` : "Loadout UI";
    if (page) rememberPage(page.path);
  }, [pathname]);

  // The location is new on every visit, so picking the same heading twice scrolls to it again.
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [location]);

  useShortcuts((key) => {
    if (["1", "2", "3"].includes(key)) dispatch({ type: "switch", index: Number(key) - 1 });
  });

  // The header's height depends on the loadout's font and text size, and the side menu sticks to it.
  useLayoutEffect(() => {
    const element = header.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setHeaderHeight(element.offsetHeight));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const lamp = (
    <Lamp loadout={loadout} onChange={(next) => dispatch({ type: "change", loadout: next })} />
  );

  return (
    <IconPackageContext value={loadout.icons}>
      <IconProvider icons={iconSets[loadout.icons]}>
        <div
          style={{ "--header-height": `${headerHeight}px` } as CSSProperties}
          className="flex min-h-dvh flex-col"
        >
          <a
            href="#content"
            className="sr-only z-20 bg-background px-4 py-2 focus:not-sr-only focus:fixed"
          >
            Skip to content
          </a>
          <header
            ref={header}
            className="sticky top-0 z-10 border-b-theme border-border bg-surface text-surface-foreground"
          >
            <div className="mx-auto flex max-w-[92rem] flex-wrap items-center gap-x-3 gap-y-1.5 px-3 py-2 sm:px-6">
              <Link
                to="/"
                className="mr-auto flex items-center gap-2 rounded-theme-sm px-1 font-display text-display-sm font-(weight:--ui-display-weight) tracking-(--ui-display-tracking) focus-ring lg:mr-1"
              >
                <Logo className="size-8 shrink-0" />
                Loadout UI
              </Link>
              <nav aria-label="Main" className="mr-auto flex gap-1 max-lg:hidden">
                {areas.map(({ to, label }) => (
                  <ButtonLink
                    key={to}
                    size="sm"
                    variant={pathname.startsWith(to) ? "secondary" : "ghost"}
                    render={<NavLink to={to} />}
                  >
                    {label}
                  </ButtonLink>
                ))}
              </nav>
              <div className="min-w-0 max-xl:order-last max-xl:w-full xl:*:mr-0">
                <LoadoutTabs
                  state={state}
                  onSwitch={(index) => dispatch({ type: "switch", index })}
                />
              </div>
              <Search />
              <div className="flex max-lg:hidden">{lamp}</div>
              <Dialog
                open={menuOpenAt === location}
                onOpenChange={(open) => setMenuOpenAt(open ? location : undefined)}
              >
                <DialogTrigger
                  render={<Button variant="secondary" size="sm" className="lg:hidden" />}
                >
                  Menu
                </DialogTrigger>
                <DialogContent className="flex flex-col gap-5">
                  <DialogTitle>Menu</DialogTitle>
                  <nav aria-label="Main" className="flex flex-wrap gap-2">
                    {areas.map(({ to, label }) => (
                      <ButtonLink
                        key={to}
                        size="sm"
                        variant="secondary"
                        render={<NavLink to={to} />}
                      >
                        {label}
                      </ButtonLink>
                    ))}
                  </nav>
                  <div className="flex">{lamp}</div>
                  <SideMenu />
                </DialogContent>
              </Dialog>
            </div>
          </header>
          <Outlet />
        </div>
        <Toaster />
      </IconProvider>
    </IconPackageContext>
  );
}
