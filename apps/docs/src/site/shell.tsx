import { type CSSProperties, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { IconProvider } from "@/components/ui/icon";
import { Toaster } from "@/components/ui/toast";
import { Link, NavLink, Outlet, useLocation } from "react-router";

import "../customizer/fonts";
import { IconPackageContext, iconSets } from "../customizer/icons";
import { Lamp } from "../customizer/lamp";
import { LoadoutTabs } from "../customizer/loadout-tabs";
import { useShortcuts } from "../customizer/use-shortcuts";
import { pages } from "../navigation";
import { rememberPage } from "../search/recent-pages";
import { Search } from "../search/search";
import { HeaderMenu } from "./header-menu";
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

  const tabs = (stacked: boolean) => (
    <LoadoutTabs
      state={state}
      onSwitch={(index) => dispatch({ type: "switch", index })}
      stacked={stacked}
    />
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
            <div className="mx-auto flex max-w-[92rem] items-center gap-3 px-3 py-2 sm:px-6">
              <Link
                to="/"
                className="mr-auto flex min-w-0 items-center gap-2 rounded-theme-sm px-1 font-display text-display-sm font-(weight:--ui-display-weight) tracking-(--ui-display-tracking) focus-ring lg:mr-0 lg:shrink-0"
              >
                <Logo className="size-8 shrink-0" />
                <span className="truncate">Loadout UI</span>
              </Link>
              <nav aria-label="Main" className="mr-auto flex shrink-0 gap-1 max-lg:hidden">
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
              <div className="min-w-0 max-lg:hidden">{tabs(false)}</div>
              <Search />
              <div className="flex shrink-0 max-lg:hidden">{lamp}</div>
              <HeaderMenu
                open={menuOpenAt === location}
                onOpenChange={(open) => setMenuOpenAt(open ? location : undefined)}
              >
                <nav aria-label="Main" className="flex flex-col gap-1">
                  {areas.map(({ to, label }) => (
                    <ButtonLink
                      key={to}
                      size="sm"
                      variant={pathname.startsWith(to) ? "secondary" : "ghost"}
                      className="h-10 justify-start"
                      render={<NavLink to={to} />}
                    >
                      {label}
                    </ButtonLink>
                  ))}
                </nav>
                <div className="flex flex-col gap-3 border-y-(length:--ui-border-width) border-border py-4">
                  {tabs(true)}
                  <div className="flex">{lamp}</div>
                </div>
                <SideMenu />
              </HeaderMenu>
            </div>
          </header>
          <Outlet />
        </div>
        <Toaster />
      </IconProvider>
    </IconPackageContext>
  );
}
