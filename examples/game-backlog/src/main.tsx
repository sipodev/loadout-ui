import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./app";
import { restoreLook } from "./hooks/use-look";
import "./styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("index.html has no #root element");

restoreLook();
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
