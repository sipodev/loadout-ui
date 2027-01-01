import { Button } from "@/components/ui/button";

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
