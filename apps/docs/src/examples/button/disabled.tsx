import { Button } from "@/components/ui/button";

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
