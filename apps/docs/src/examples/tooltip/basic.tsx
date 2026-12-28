import { Button, Tooltip } from "loadoutui";

export default function BasicExample() {
  return (
    <Tooltip content="Everyone with the link can read it">
      <Button variant="secondary">Share</Button>
    </Tooltip>
  );
}
