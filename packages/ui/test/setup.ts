import { afterEach } from "vitest";

import "./styles.css";

afterEach(() => {
  delete document.documentElement.dataset.theme;
  delete document.documentElement.dataset.palette;
  delete document.documentElement.dataset.mode;
});
