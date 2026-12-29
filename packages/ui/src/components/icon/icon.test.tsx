import { expect, it } from "vitest";
import { render } from "vitest-browser-react";

import type { IconSet } from "../../lib/icon-set";
import { Checkbox } from "../checkbox/checkbox";
import { Select } from "../select/select";
import { IconProvider } from "./icon";

const packageIcon: IconSet["check"] = (props) => <svg {...props} data-package="" />;
const packageIcons = { check: packageIcon, chevronDown: packageIcon };

const fromPackage = () => document.querySelectorAll("svg[data-package]");

const controls = (
  <>
    <Checkbox defaultChecked>Remember me</Checkbox>
    <Select aria-label="Role" items={[{ value: "admin", label: "Admin" }]} defaultValue="admin" />
  </>
);

it("draws the components' icons with the active set, and can switch while they show", async () => {
  const screen = await render(<IconProvider icons={{}}>{controls}</IconProvider>);
  expect(screen.container.querySelectorAll("svg")).toHaveLength(2);
  expect(fromPackage()).toHaveLength(0);

  await screen.rerender(<IconProvider icons={packageIcons}>{controls}</IconProvider>);
  expect(fromPackage()).toHaveLength(2);
  await screen.getByRole("combobox").click();
  // The tick in the list, which opens outside the provider's place on the page.
  await expect.poll(fromPackage).toHaveLength(3);

  // What a set leaves out keeps the built-in icon.
  await screen.rerender(<IconProvider icons={{ check: packageIcon }}>{controls}</IconProvider>);
  expect(fromPackage()).toHaveLength(2);
  expect(screen.container.querySelectorAll("svg")).toHaveLength(2);
});
