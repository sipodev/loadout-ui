import { Button } from "component-library";

export default function Variants() {
  return (
    <>
      <Button>Create project</Button>
      <Button variant="secondary">Cancel</Button>
      <Button variant="ghost">Settings</Button>
      <Button variant="destructive">Delete project</Button>
    </>
  );
}
