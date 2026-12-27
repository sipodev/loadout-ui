import { ButtonLink } from "component-library";
import { Link } from "react-router";

export default function LinkExample() {
  return (
    <>
      <ButtonLink href="https://base-ui.com">Base UI</ButtonLink>
      <ButtonLink variant="secondary" render={<Link to="/theming" />}>
        Theming guide
      </ButtonLink>
    </>
  );
}
