import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export default function BasicExample() {
  return (
    <Tooltip content="Everyone with the link can read it">
      <Button variant="secondary">Share</Button>
    </Tooltip>
  );
}
