import { expect, it } from "vitest";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../../test/accessibility";
import { applyLook, looks } from "../../../../../ui/test/themes";
import { Button } from "../button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./card";

it("lets the title use another heading level", async () => {
  const screen = await render(
    <>
      <CardTitle>Default</CardTitle>
      <CardTitle render={<h2 />}>Second level</CardTitle>
    </>,
  );
  await expect.element(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Default");
  await expect.element(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Second level");
});

it.each(looks)("has no accessibility problems in $theme $palette $mode", async (look) => {
  applyLook(look);
  const screen = await render(
    <main className="bg-background p-4 text-foreground">
      <h1>Projects</h1>
      <Card>
        <CardHeader>
          <CardTitle render={<h2 />}>Website redesign</CardTitle>
          <CardDescription>Updated 2 days ago</CardDescription>
        </CardHeader>
        <CardContent>12 open tasks</CardContent>
        <CardFooter>
          <Button variant="ghost">Settings</Button>
        </CardFooter>
      </Card>
    </main>,
  );
  await expectAccessible(screen.container);
});
