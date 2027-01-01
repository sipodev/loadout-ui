import { ButtonLink } from "@/components/ui/button";
import { Link } from "react-router";

export default function LinkExample() {
  return (
    <>
      <ButtonLink href="https://base-ui.com">Base UI</ButtonLink>
      <ButtonLink variant="secondary" render={<Link to="/docs/theming" />}>
        Theming guide
      </ButtonLink>
    </>
  );
}
