import { lazy, Suspense, useEffect } from "react";
import { IconProvider, Toaster } from "loadoutui";
import { Check, ChevronDown, CircleAlert, Minus, X } from "lucide-react";
import { NavLink, Route, Routes, useLocation } from "react-router";

import { LookPicker } from "./components/look-picker";
import { pages, sections } from "./navigation";
import { NotFoundPage } from "./pages/not-found";
import { rememberPage } from "./search/recent-pages";
import { Search } from "./search/search";

const icons = {
  check: Check,
  minus: Minus,
  close: X,
  alert: CircleAlert,
  chevronDown: ChevronDown,
};

// Loaded on its own, because it brings many fonts and icons.
const Customizer = lazy(async () => {
  const [{ Customizer: component }] = await Promise.all([
    import("./customizer/customizer"),
    import("./customizer/fonts"),
  ]);
  return { default: component };
});

export function App() {
  return (
    <Routes>
      <Route
        path="/customizer"
        element={
          <Suspense>
            <title>Customizer | Loadout UI</title>
            <Customizer />
          </Suspense>
        }
      />
      <Route path="*" element={<Documentation />} />
    </Routes>
  );
}

function Documentation() {
  const location = useLocation();
  const { pathname } = location;

  useEffect(() => {
    const page = pages.find((candidate) => candidate.path === pathname);
    document.title = page ? `${page.title} | Loadout UI` : "Loadout UI";
    if (page) rememberPage(page.path);
  }, [pathname]);

  // The location is new on every visit, so picking the same heading twice scrolls to it again.
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [location]);

  return (
    <IconProvider icons={icons}>
      <a
        href="#content"
        className="sr-only z-20 bg-background px-4 py-2 focus:not-sr-only focus:fixed"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-10 border-b-theme border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 sm:px-6">
          <NavLink
            to="/"
            className="focus-ring font-display text-base font-(weight:--ui-display-weight) tracking-(--ui-display-tracking)"
          >
            Loadout UI
          </NavLink>
          <NavLink
            to="/customizer"
            className="focus-ring mr-auto underline-offset-4 hover:underline"
          >
            Customizer
          </NavLink>
          <Search />
          <LookPicker />
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-x-12 px-4 sm:px-6 md:grid-cols-[11rem_minmax(0,1fr)]">
        <nav
          aria-label="Pages"
          className="flex flex-wrap gap-x-8 gap-y-4 pt-6 md:sticky md:top-24 md:flex-col md:self-start md:pt-10"
        >
          {sections.map((section) => (
            <div key={section.title}>
              <p className="mb-1 text-sm text-muted-foreground">{section.title}</p>
              <ul className="flex flex-wrap gap-x-4 md:flex-col">
                {section.pages.map((page) => (
                  <li key={page.path}>
                    <NavLink
                      to={page.path}
                      end
                      className="focus-ring inline-block py-1 underline-offset-4 hover:underline aria-[current=page]:font-medium aria-[current=page]:underline aria-[current=page]:decoration-2"
                    >
                      {page.title}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <main id="content" className="min-w-0 pt-8 pb-24 md:pt-10">
          <Routes>
            {pages.map((page) => (
              <Route key={page.path} path={page.path} element={page.element} />
            ))}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
      <Toaster />
    </IconProvider>
  );
}
