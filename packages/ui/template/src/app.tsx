import { Route, Routes } from "react-router";

import { AppLayout } from "@/layouts/app-layout";
import { Inventory } from "@/pages/inventory";
import { NotFound } from "@/pages/not-found";
import { Welcome } from "@/pages/welcome";

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Welcome />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
