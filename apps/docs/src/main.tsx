import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { restoreLook } from "loadoutui";
import { BrowserRouter } from "react-router";

import { App } from "./app";
import "./styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("index.html has no #root element");

restoreLook();
createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
