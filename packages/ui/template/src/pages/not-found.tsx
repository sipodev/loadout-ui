import { Link } from "react-router";

import { ButtonLink } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";

export function NotFound() {
  return (
    <div className="grid justify-items-start gap-4">
      <title>Page not found | My app</title>
      <Heading level={1} size="xl">
        This page doesn't exist
      </Heading>
      <p className="text-muted-foreground">The address may have a typo.</p>
      <ButtonLink render={<Link to="/" />}>Go to the start</ButtonLink>
    </div>
  );
}
