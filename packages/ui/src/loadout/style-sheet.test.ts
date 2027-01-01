import { expect, it } from "vitest";

import { defaultLoadout } from "./options";
import { loadoutStyleSheet } from "./style-sheet";

it("imports Basic before the other themes, which it would win over otherwise", () => {
  const css = loadoutStyleSheet(defaultLoadout("retro"), ["retro", "terminal", "basic"]);
  const imports = [...css.matchAll(/loadoutui\/themes\/(\w+)\.css/g)].map(([, id]) => id);
  expect(imports).toEqual(["basic", "retro", "terminal"]);
});
