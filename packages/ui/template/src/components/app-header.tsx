import { Link, NavLink } from "react-router";

import { ThemeMenu } from "@/components/theme-menu";
import { Button, ButtonLink } from "@/components/ui/button";
import { Menu, MenuContent, MenuLinkItem, MenuTrigger } from "@/components/ui/menu";
import { useMediaQuery } from "@/hooks/use-media-query";

const pages = [
  { to: "/", label: "Welcome" },
  { to: "/inventory", label: "Inventory" },
];

export function AppHeader() {
  const isWide = useMediaQuery("(min-width: 40rem)");

  return (
    <header className="border-b-theme border-border bg-surface text-surface-foreground">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3 sm:px-6">
        <Link to="/" className="focus-ring mr-auto rounded-theme-xs font-display text-display-sm">
          My app
        </Link>
        {isWide ? (
          <nav aria-label="Pages" className="flex gap-1">
            {pages.map(({ to, label }) => (
              <ButtonLink
                key={to}
                variant="ghost"
                size="sm"
                render={<NavLink to={to} />}
                className="aria-[current=page]:bg-muted"
              >
                {label}
              </ButtonLink>
            ))}
          </nav>
        ) : (
          <Menu>
            <MenuTrigger render={<Button variant="ghost" size="sm" />}>Pages</MenuTrigger>
            <MenuContent align="end">
              {pages.map(({ to, label }) => (
                <MenuLinkItem key={to} render={<Link to={to} />}>
                  {label}
                </MenuLinkItem>
              ))}
            </MenuContent>
          </Menu>
        )}
        <ThemeMenu />
      </div>
    </header>
  );
}
