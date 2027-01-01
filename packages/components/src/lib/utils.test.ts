import { expect, it } from "vitest";

import { cn } from "./utils";

it("keeps the text colour next to a control text size", () => {
  expect(cn("text-primary-foreground text-control-sm")).toBe(
    "text-primary-foreground text-control-sm",
  );
});

it("lets a later class replace a theme class", () => {
  expect(cn("text-control-sm", "text-lg")).toBe("text-lg");
  expect(cn("shadow-control", "shadow-lg")).toBe("shadow-lg");
  expect(cn("rounded-theme", "rounded-full")).toBe("rounded-full");
  expect(cn("border-theme border-control-border", "border-0")).toBe(
    "border-control-border border-0",
  );
});
