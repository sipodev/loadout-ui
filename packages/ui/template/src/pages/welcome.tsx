import { Link } from "react-router";

import { ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Item, ItemList } from "@/components/ui/item";

const guides = [
  {
    title: "Loadout UI",
    description: "Every component with its code, and the customizer",
    href: "https://loadout-ui.web.app",
  },
  {
    title: "React",
    description: "How to build pages from components",
    href: "https://react.dev",
  },
  {
    title: "Base UI",
    description: "The accessible parts under the components",
    href: "https://base-ui.com/react/overview/quick-start",
  },
];

export function Welcome() {
  return (
    <div className="grid gap-10">
      <title>Welcome | My app</title>
      <div className="grid justify-items-start gap-4">
        <Heading level={1} size="xl">
          Your app is ready
        </Heading>
        <p className="max-w-prose text-muted-foreground">
          It starts with a small loadout of components, and every one of them is a file you can
          change. This page is in <code>src/pages/welcome.tsx</code>.
        </p>
        <ButtonLink render={<Link to="/inventory" />}>See them in use</ButtonLink>
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle render={<h2 />}>Equip another component</CardTitle>
            <CardDescription>
              This copies it into <code>src/components/ui</code>.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <pre className="overflow-x-auto rounded-theme bg-muted p-3 text-sm">
              <code>npx loadoutui add date-picker</code>
            </pre>
            <p>
              <code>npx loadoutui list</code> shows all of them.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle render={<h2 />}>Learn more</CardTitle>
          </CardHeader>
          <CardContent>
            <ItemList aria-label="Guides" divided>
              {guides.map((guide) => (
                <Item key={guide.title} {...guide} />
              ))}
            </ItemList>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
