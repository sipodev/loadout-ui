import { useState } from "react";
import { Button } from "@/components/ui/button";
import { showToast } from "@/components/ui/toast";

export default function UndoExample() {
  const [archived, setArchived] = useState(false);

  function archive() {
    setArchived(true);
    showToast({
      title: "Task archived",
      action: { label: "Undo", onClick: () => setArchived(false) },
    });
  }

  return (
    <>
      <p>Book the venue{archived && " (archived)"}</p>
      <Button size="sm" variant="secondary" disabled={archived} onClick={archive}>
        Archive
      </Button>
    </>
  );
}
