import { Button } from "component-library";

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
