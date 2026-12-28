import { useEffect } from "react";
import { Toaster } from "loadoutui";
import { NavLink, Route, Routes, useLocation } from "react-router";

import { LookPicker } from "./components/look-picker";
import { FormValidationPage } from "./pages/form-validation";
import { ButtonPage } from "./pages/button";
import { DialogPage } from "./pages/dialog";
import { FieldPage } from "./pages/field";
import { FormPage } from "./pages/form";
import { HeadingPage } from "./pages/heading";
import { InputPage } from "./pages/input";
import { TabsPage } from "./pages/tabs";
import { TextareaPage } from "./pages/textarea";
import { CardPage } from "./pages/card";
import { CheckboxPage } from "./pages/checkbox";
import { SelectPage } from "./pages/select";
import { MenuPage } from "./pages/menu";
import { RadioGroupPage } from "./pages/radio-group";
import { SwitchPage } from "./pages/switch";
import { ToastPage } from "./pages/toast";
import { TooltipPage } from "./pages/tooltip";
import { GettingStartedPage } from "./pages/getting-started";
import { NotFoundPage } from "./pages/not-found";
import { ThemingPage } from "./pages/theming";

const sections = [
  {
    title: "Guides",
    pages: [
      { path: "/", title: "Getting started", element: <GettingStartedPage /> },
      { path: "/theming", title: "Theming", element: <ThemingPage /> },
    ],
  },
  {
    title: "Basic",
    pages: [
      { path: "/components/button", title: "Button", element: <ButtonPage /> },
      { path: "/components/card", title: "Card", element: <CardPage /> },
      { path: "/components/checkbox", title: "Checkbox", element: <CheckboxPage /> },
      { path: "/components/dialog", title: "Dialog", element: <DialogPage /> },
      { path: "/components/field", title: "Field", element: <FieldPage /> },
      { path: "/components/heading", title: "Heading", element: <HeadingPage /> },
      { path: "/components/input", title: "Input", element: <InputPage /> },
      { path: "/components/menu", title: "Menu", element: <MenuPage /> },
      { path: "/components/radio-group", title: "Radio group", element: <RadioGroupPage /> },
      { path: "/components/select", title: "Select", element: <SelectPage /> },
      { path: "/components/switch", title: "Switch", element: <SwitchPage /> },
      { path: "/components/tabs", title: "Tabs", element: <TabsPage /> },
      { path: "/components/textarea", title: "Textarea", element: <TextareaPage /> },
      { path: "/components/toast", title: "Toast", element: <ToastPage /> },
      { path: "/components/tooltip", title: "Tooltip", element: <TooltipPage /> },
    ],
  },
  {
    title: "Forms",
    pages: [
      { path: "/components/form", title: "Form", element: <FormPage /> },
      {
        path: "/components/form-validation",
        title: "Form validation",
        element: <FormValidationPage />,
      },
    ],
  },
];

export const pages = sections.flatMap((section) => section.pages);

export function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = pages.find((candidate) => candidate.path === pathname);
    document.title = page ? `${page.title} | Loadout UI` : "Loadout UI";
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a
        href="#content"
        className="sr-only z-20 bg-background px-4 py-2 focus:not-sr-only focus:fixed"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-10 border-b-theme border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-3 sm:px-6">
          <NavLink
            to="/"
            className="focus-ring font-display text-base font-(weight:--ui-display-weight) tracking-(--ui-display-tracking)"
          >
            Loadout UI
          </NavLink>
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
    </>
  );
}
