import { Button } from "loadoutui";

export default function Disabled() {
  return (
    <>
      <Button disabled>Create project</Button>
      <Button variant="secondary" disabled>
        Cancel
      </Button>
    </>
  );
}
