import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router";

import { componentPages, pages } from "./navigation";
import { NotFoundPage } from "./pages/not-found";
import { Documentation } from "./site/documentation";
import { Home } from "./site/home";
import { Shell } from "./site/shell";

const Customizer = lazy(async () => {
  const { Customizer: component } = await import("./customizer/customizer");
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
      <Route element={<Shell />}>
        <Route path="/" element={<Home />} />
        <Route element={<Documentation />}>
          {pages.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
          <Route
            path="/components"
            element={<Navigate to={componentPages[0]?.path ?? "/"} replace />}
          />
          {/* Where these pages were before the home page. */}
          <Route path="/theming" element={<Navigate to="/docs/theming" replace />} />
          <Route path="/icons" element={<Navigate to="/docs/icons" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
